
document.addEventListener("DOMContentLoaded", () => {
    const issueForm = document.getElementById("issueForm");

    if (!issueForm) {
        console.error("CivicAI: issueForm was not found.");
        return;
    }

    const problemInput = document.getElementById("problem");
    const languageSelect = document.getElementById("language");
    const locationInput = document.getElementById("location");

    // Photo and GPS controls
    const photoInput = document.getElementById("evidencePhotos");
    const photoPreview = document.getElementById("photoPreview");

    const captureGpsButton = document.getElementById("captureGps");
    const clearGpsButton = document.getElementById("clearGps");
    const gpsStatus = document.getElementById("gpsStatus");

    const latitudeInput = document.getElementById("latitude");
    const longitudeInput = document.getElementById("longitude");
    const gpsAccuracyInput = document.getElementById("gpsAccuracy");

    const micButton = document.getElementById("micButton");
    const micStatus = document.getElementById("micStatus");

    const MAX_PHOTOS = 4;
    const MAX_PHOTO_SIZE = 5 * 1024 * 1024;

    const allowedPhotoTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    // =====================================================
    // 1. MULTILINGUAL VOICE INPUT
    // =====================================================

    if (problemInput && languageSelect && micButton) {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            micButton.disabled = true;

            if (micStatus) {
                micStatus.textContent =
                    "Voice input is not supported. Please use Google Chrome.";
            }
        } else {
            const recognition = new SpeechRecognition();

            recognition.continuous = true;
            recognition.interimResults = true;
            recognition.maxAlternatives = 1;

            const languageCodes = {
                English: "en-IN",
                Hindi: "hi-IN",
                Marathi: "mr-IN"
            };

            let listening = false;
            let manuallyStopped = false;
            let finalTranscript = "";
            let originalText = "";
            let micErrorOccurred = false;

            function updateLanguage() {
                recognition.lang =
                    languageCodes[languageSelect.value] || "en-IN";
            }

            languageSelect.addEventListener("change", () => {
                if (listening) {
                    if (micStatus) {
                        micStatus.textContent =
                            "Stop recording before changing language.";
                    }
                    return;
                }

                updateLanguage();

                if (micStatus) {
                    micStatus.textContent =
                        "Ready to listen in " + languageSelect.value + ".";
                }
            });

            micButton.addEventListener("click", () => {
                if (listening) {
                    manuallyStopped = true;
                    recognition.stop();
                    return;
                }

                updateLanguage();

                manuallyStopped = false;
                micErrorOccurred = false;
                finalTranscript = "";
                originalText = problemInput.value.trim();

                try {
                    recognition.start();
                } catch (error) {
                    console.error("Microphone error:", error);

                    if (micStatus) {
                        micStatus.textContent =
                            "Unable to start microphone. Please try again.";
                    }
                }
            });

            recognition.onstart = () => {
                listening = true;

                micButton.textContent = "⏹️";
                micButton.setAttribute("aria-label", "Stop voice input");

                if (micStatus) {
                    micStatus.textContent =
                        "Listening in " + languageSelect.value +
                        ". Speak clearly and tap stop when finished.";
                }
            };

            recognition.onresult = (event) => {
                let interimTranscript = "";

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript =
                        event.results[i][0].transcript;

                    if (event.results[i].isFinal) {
                        finalTranscript += transcript + " ";
                    } else {
                        interimTranscript += transcript;
                    }
                }

                const newSpeech =
                    (finalTranscript + interimTranscript).trim();

                problemInput.value = [
                    originalText,
                    newSpeech
                ].filter(Boolean).join(originalText ? " " : "");

                problemInput.dispatchEvent(
                    new Event("input", { bubbles: true })
                );
            };

            recognition.onerror = (event) => {
                micErrorOccurred = true;

                const messages = {
                    "not-allowed":
                        "Microphone permission denied. Allow microphone access in browser settings.",

                    "service-not-allowed":
                        "Speech recognition service is blocked.",

                    "no-speech":
                        "No speech detected. Please try again.",

                    "audio-capture":
                        "Microphone not detected. Check your connection.",

                    "network":
                        "Network error. Check your internet connection.",

                    "aborted":
                        "Voice recording was stopped."
                };

                if (micStatus) {
                    micStatus.textContent =
                        messages[event.error] ||
                        "Voice recognition failed: " + event.error;
                }
            };

            recognition.onend = () => {
                listening = false;

                micButton.textContent = "🎤";
                micButton.setAttribute("aria-label", "Start voice input");

                if (micErrorOccurred) {
                    micErrorOccurred = false;
                    manuallyStopped = false;
                    return;
                }

                if (micStatus) {
                    micStatus.textContent = finalTranscript.trim()
                        ? "Voice input captured successfully. Please review."
                        : manuallyStopped
                            ? "Recording stopped. No speech was captured."
                            : "Recording ended. Tap microphone to try again.";
                }

                manuallyStopped = false;
            };

            updateLanguage();
        }
    }

    // =====================================================
    // 2. PHOTO UPLOAD AND PREVIEW
    // =====================================================

    function renderPhotoPreview() {
        if (!photoInput || !photoPreview) return;

        photoPreview.replaceChildren();

        Array.from(photoInput.files || []).forEach((file) => {
            const wrapper = document.createElement("div");
            wrapper.className = "photo-preview-item";

            const label = document.createElement("p");
            label.textContent = file.name;
            label.className = "field-help";

            if (allowedPhotoTypes.includes(file.type)) {
                const image = document.createElement("img");
                const objectUrl = URL.createObjectURL(file);

                image.src = objectUrl;
                image.alt = "Selected evidence photo";

                image.style.maxWidth = "120px";
                image.style.maxHeight = "100px";
                image.style.objectFit = "cover";
                image.style.borderRadius = "10px";
                image.style.marginBottom = "6px";

                image.onload = () => URL.revokeObjectURL(objectUrl);
                image.onerror = () => URL.revokeObjectURL(objectUrl);

                wrapper.appendChild(image);
            }

            wrapper.appendChild(label);
            photoPreview.appendChild(wrapper);
        });
    }

    if (photoInput) {
        photoInput.addEventListener("change", () => {
            const files = Array.from(photoInput.files || []);

            if (files.length > MAX_PHOTOS) {
                alert("You can attach a maximum of 4 photos.");

                photoInput.value = "";
                renderPhotoPreview();
                return;
            }

            const invalidFile = files.find((file) =>
                !allowedPhotoTypes.includes(file.type) ||
                file.size > MAX_PHOTO_SIZE ||
                file.size === 0
            );

            if (invalidFile) {
                alert(
                    "Each photo must be a valid JPEG, PNG, or WebP image " +
                    "and must be smaller than or equal to 5 MB."
                );

                photoInput.value = "";
                renderPhotoPreview();
                return;
            }

            renderPhotoPreview();
        });
    }

    // =====================================================
    // 3. GPS LOCATION CAPTURE
    // =====================================================

    if (captureGpsButton) {
        captureGpsButton.addEventListener("click", () => {
            if (!navigator.geolocation) {
                if (gpsStatus) {
                    gpsStatus.textContent =
                        "GPS is not supported. Please enter location manually.";
                }
                return;
            }

            captureGpsButton.disabled = true;
            captureGpsButton.textContent = "Locating...";

            if (gpsStatus) {
                gpsStatus.textContent =
                    "Requesting your location permission...";
            }

            navigator.geolocation.getCurrentPosition(
                (position) => {
                    if (latitudeInput) {
                        latitudeInput.value =
                            position.coords.latitude;
                    }

                    if (longitudeInput) {
                        longitudeInput.value =
                            position.coords.longitude;
                    }

                    if (gpsAccuracyInput) {
                        gpsAccuracyInput.value =
                            position.coords.accuracy ?? "";
                    }

                    if (gpsStatus) {
                        gpsStatus.textContent =
                            "GPS captured successfully. Accuracy: approximately " +
                            Math.round(position.coords.accuracy) + " metres.";
                    }

                    captureGpsButton.disabled = false;
                    captureGpsButton.textContent = "Capture GPS";
                },

                (error) => {
                    const messages = {
                        1: "Location permission denied. Enter location manually.",
                        2: "Location unavailable. Please try again.",
                        3: "Location request timed out. Please try again."
                    };

                    if (gpsStatus) {
                        gpsStatus.textContent =
                            messages[error.code] ||
                            "Unable to capture GPS. Enter location manually.";
                    }

                    captureGpsButton.disabled = false;
                    captureGpsButton.textContent = "Capture GPS";
                },

                {
                    enableHighAccuracy: true,
                    timeout: 15000,
                    maximumAge: 0
                }
            );
        });
    }

    if (clearGpsButton) {
        clearGpsButton.addEventListener("click", () => {
            if (latitudeInput) latitudeInput.value = "";
            if (longitudeInput) longitudeInput.value = "";
            if (gpsAccuracyInput) gpsAccuracyInput.value = "";

            if (gpsStatus) {
                gpsStatus.textContent =
                    "GPS cleared. Enter your location manually if required.";
            }
        });
    }

    // =====================================================
    // 4. FORM SUBMISSION
    // =====================================================

    issueForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const problem = problemInput?.value.trim() || "";
        const language = languageSelect?.value || "English";
        const location = locationInput?.value.trim() || "";

        if (!problem || !location) {
            alert("Please enter the problem description and location.");
            return;
        }

        const citizenEmail = sessionStorage.getItem("userEmail");

        if (!citizenEmail) {
            alert("Please login before submitting a civic issue.");
            window.location.href = "login.html";
            return;
        }

        const photos = Array.from(photoInput?.files || []);

        if (photos.length > MAX_PHOTOS) {
            alert("You can attach a maximum of 4 photos.");
            return;
        }

        const invalidPhoto = photos.find((file) =>
            !allowedPhotoTypes.includes(file.type) ||
            file.size === 0 ||
            file.size > MAX_PHOTO_SIZE
        );

        if (invalidPhoto) {
            alert(
                "Please select valid JPEG, PNG, or WebP photos, up to 5 MB each."
            );
            return;
        }

        const submitButton = issueForm.querySelector(
            'button[type="submit"], input[type="submit"]'
        );

        const originalButtonText = submitButton
            ? (submitButton.tagName === "INPUT"
                ? submitButton.value
                : submitButton.textContent)
            : "";

        if (submitButton) {
            submitButton.disabled = true;

            if (submitButton.tagName === "INPUT") {
                submitButton.value = "Submitting...";
            } else {
                submitButton.textContent = "Submitting...";
            }
        }

        try {
            const formData = new FormData();

            formData.append("problem", problem);
            formData.append("language", language);
            formData.append("location", location);
            formData.append("citizen_email", citizenEmail);

            if (latitudeInput?.value && longitudeInput?.value) {
                formData.append("latitude", latitudeInput.value);
                formData.append("longitude", longitudeInput.value);

                if (gpsAccuracyInput?.value) {
                    formData.append(
                        "gps_accuracy_m",
                        gpsAccuracyInput.value
                    );
                }
            }

            photos.forEach((photo) => {
                formData.append("evidence_photos", photo);
            });

            const response = await fetch("/api/report", {
                method: "POST",
                body: formData
            });

            const responseText = await response.text();

            let result;

            try {
                result = JSON.parse(responseText);
            } catch (parseError) {
                console.error("Invalid JSON response:", responseText);

                alert(
                    "CivicAI server returned an unexpected response.\n\n" +
                    "HTTP Status: " + response.status + "\n\n" +
                    responseText.substring(0, 500)
                );

                return;
            }

            // Duplicate complaint detection
            if (
                response.status === 409 &&
                result.code === "DUPLICATE_REPORT"
            ) {
                const similarity = Number(result.similarity_score);

                const similarityText = Number.isFinite(similarity)
                    ? "\nSimilarity: " + similarity + "%"
                    : "";

                alert(
                    "⚠️ Possible Duplicate Complaint\n\n" +
                    (result.message || "A similar report already exists.") +
                    "\nExisting Report ID: " +
                    (result.existing_report_id || "Unavailable") +
                    "\nCurrent Status: " +
                    (result.existing_status || "Unknown") +
                    similarityText +
                    (result.matched_problem
                        ? "\n\nExisting complaint: " + result.matched_problem
                        : "")
                );

                return;
            }

            if (!response.ok) {
                alert(
                    "Failed to submit civic issue.\n\n" +
                    (result.message || "Unknown server error.")
                );

                return;
            }

            // Successful submission
            alert(
                "Civic issue submitted successfully!\n\n" +
                "Report ID: " + result.id + "\n" +
                "AI Category: " + result.category + "\n" +
                "AI Severity: " + result.severity + "\n" +
                "Location: " + result.location + "\n" +
                "AI Priority Score: " + result.priority_score + "/100" +
                (result.evidence_count !== undefined
                    ? "\nPhotos uploaded: " + result.evidence_count
                    : "") +
                (result.latitude != null && result.longitude != null
                    ? "\nGPS coordinates captured."
                    : "\nGPS coordinates not provided.")
            );

            issueForm.reset();

            if (photoPreview) {
                photoPreview.replaceChildren();
            }

            if (gpsStatus) {
                gpsStatus.textContent =
                    "GPS not captured. You can enter your location manually.";
            }

            if (micStatus) {
                micStatus.textContent = "Ready for your next report.";
            }

        } catch (error) {
            console.error("Report submission error:", error);

            alert(
                "Unable to submit the report. Please check your internet " +
                "connection and try again."
            );

        } finally {
            if (submitButton) {
                submitButton.disabled = false;

                if (submitButton.tagName === "INPUT") {
                    submitButton.value = originalButtonText;
                } else {
                    submitButton.textContent = originalButtonText;
                }
            }
        }
    });
});
