//"use strict";
var ___mgs = ___mgs || [];
var _micro = {
	ver : "_micro_v.202611231300",
	cdn : null,
	host : null,
	im : null,
	ms : null,
	ma : null,
	ml : null,
	muu : null,
	mcl : null,
	msai : null,
	msd : null,
	mgclid : null,
	mfbclid : null,
	mobclid : null,
	mtblci : null,
	mfl : null,
	mfln : null,
	mflt : null,
	msref : null,
	msname : null,
	mclk : null,
	mpl : null,
	mp : null,
	fromAd : null,
	mlt : "microsite",
	msprefix : "_magnet",
	title : "",
	form : null,
	packagedData : [],
	lastEmailCalled : "",
	trackingLoaded : true,
	maxWait : 4000,
	waitStep : 50,
	currentWait : 0,
	urls : null,
	timer : null,
	referrer : "",
	page : "",
	js : null,
	redirectUrl : null,
	initialised : false,
	country : null,
	countryForTel : null,
	setInitCountry : null,
	showButtonError : false,
	showErrorIcon : false,
	showErrorText : true,
	writeResponseDefault : true,
	token : null,
	debug : false,
	utmTags : ["utm_campaign", "utm_content", "utm_medium", "utm_source", "utm_term"],
	utms : {},
	surveyId : null,
	surveyLeads : [],
	surveyPage : 0,
	surveyUtmCampaign : null,
	surveyAdGroupId : null,
	surveyAdCount : 1,
	typ : null,
	cache : {},
	qRules : [],
	lightBoxNode : null,
	lightboxObject : null,
	lightboxResizeHandler : null,
	pendingValidation : 0,
	submitted : false,
	submitPending : false,
	submitCallback : null,
	submitTimer : null,
	loaderNode : null,
	retrievedMsgNode : null,
    consentCookieName : "_magConsent",
    consentEssential : "essential",
    consentLegitimateInterest : "legitimateInterest",
    consentSiteImprovements : "siteImprovements",
    consentAdvertising : "advertising",
	cookieDomain : null,
    consentObserved : false,
    consentState : null,
    externalConsentState : null,
    consentPackagingFallbackEnabled : false,
    consentMessageListenerInitialised : false,
    formInteractionListenerInitialised : false,
    formInteractionMessageSent : false,
    pendingCookieWrites : [],
    cookiePurposePatterns : [
        [/^_magnet\d+$/, "essential"]
    ],
    cookiePurposeByName : {
        "_magConsent" : "essential",
        "_magnetLast" : "essential",
        "_mdebug" : "essential",
        "_mutm" : "legitimateInterest",
        "_muu" : "essential",
        "mgtest" : "essential"
        // TODO: ADD COOKIES AND THEIR PURPOSE
    },
    getCookiePurpose : function(cName) {
        if (!cName) {
            return this.consentEssential;
        }
        if (Object.prototype.hasOwnProperty.call(this.cookiePurposeByName, cName)) {
            return this.cookiePurposeByName[cName];
        }
        for (var i = 0; i < this.cookiePurposePatterns.length; i++) {
            if (this.cookiePurposePatterns[i][0].test(cName)) {
                return this.cookiePurposePatterns[i][1];
            }
        }
        return this.consentLegitimateInterest;
    },
    getKnownCookiePurpose : function(cName) {
        if (!cName) {
            return null;
        }
        if (Object.prototype.hasOwnProperty.call(this.cookiePurposeByName, cName)) {
            return this.cookiePurposeByName[cName];
        }
        for (var i = 0; i < this.cookiePurposePatterns.length; i++) {
            if (this.cookiePurposePatterns[i][0].test(cName)) {
                return this.cookiePurposePatterns[i][1];
            }
        }
        return null;
    },
	pageIndex : 0,
	controlPageIndex : 0,
	previousPageIndex : -1,
	maxPageIndexSubmitResetOnPreviousPage : false,
	maxPageIndexSubmit : 0,
	pages : [],
	clearedAnswers : [],
	mlead : null,
	win : window,
    logger : [],
    logPanelReplayed : false,
	isVisible : false,
	isIOS : false,
	eventActivated : true,
	submitFormResp : null,
	partialSubmitFormResp : null,
	submitTypOptOutResps : {},
	typOptOutHandlers : {},
	retrievableAnswers : false,
	retrievedAnswers : false,
	retrievedNonKeyAnswers : false,
	retrievedNonKeyAnsKey : "mag_rtrvd_non_key",
	ignoreQRulesIfSourceOfRuleHidden : true,
	pageReloadInterval : null,
	fileUploadResp : null,
	fileUploadResps : {},
	fileUploadErrMsg : " again. A server error occurred while processing your file",
	fileInputClicked : null,
	uploadedFileNames : {},
	verifyTelephoneResps : {},
	verifyTelephonePending : false,
	telephone : null,
	telephoneQuestionId : 0,
	displayCountryIfInvalidTelephone : false,
	hideLoaderOnFail : true,
	noScrollToResp : false,
    scrollOnPageChange : true,
	addKeyValueToObj : function(obj, key, val) {
		if (obj && key && val) {
			if (typeof obj !== 'object' || obj === null) {
				obj = {};
			}
			obj[key] = val;
			//cons.ole.log("JSON.stringify(obj) --> " + JSON.stringify(obj));
		}
	},
	deleteFromObj : function(obj, key) {
		if (typeof obj === 'object' && obj !== null && key) {
			delete obj[key];
		}
	},
	addUploadedFileName : function(fileInputId, fileName) {
		this.addKeyValueToObj(this.uploadedFileNames, fileInputId, fileName);
	},
	getUploadedFileName : function(fileInputId) {
		if (typeof this.uploadedFileNames === 'object' && this.uploadedFileNames !== null && this.uploadedFileNames.hasOwnProperty(fileInputId)) {
			return this.uploadedFileNames[fileInputId];
		}
		return "";
	},
	getValueForKey : function(obj, key) {
		if (typeof obj === 'object' && obj !== null && obj.hasOwnProperty(key)) {
			return obj[key];
		}
		return "";
	},
	fileUploadInProgress : false,
	fileInputBeingUploaded : null,
	updateSurveyProgress : function() {
		return;
	},
	endSurvey : function() {
		return;
	},
	hasSurvey : function() {
		return this.surveyId > 0 || this.surveyAdGroupId > 0;
	},
	postLoad : function() {
		return;
	},
	postSubmit : function() {
		return;
	},
	preSubmit : function() {
		return true;
	},
	postNextPage : function() {
		return;
	},
	postFadeIn : function() {
		return;
	},
	postPartialSubmit : function() {
		return;
	},
	retrievedGoToPage : function(pageIndex) {
		if (pageIndex > 0) {
			this.goToPage(pageIndex);
			this.win.postMessage("_mpage-" + (pageIndex), "*");
		} else {
			this.log("retrievedGoToPage: call submitForm");
			this.submitForm();
		}
		this.retrievableAnswers = false;
	},
	processRetrievedParams : function(params) {
		var inputs = this.getElementsByTagNames(['input', 'textarea', 'select'], this.form);

		var delimiter = this.getValueForKey(params, "mag_delimiter");
		if (!delimiter) delimiter = "||";
		var uniqueKeys = this.getValueForKey(params, "mag_lead_unique_key");
		uniqueKeys = uniqueKeys.split(delimiter);

		var _f = function() {
			this.log("remove _mlead " + this.mlead);
			this.mlead = null;
			this.args.remove("_mlead");
			this.retrievableAnswers = false;
			this.retrievedAnswers = false;
			this.retrievedNonKeyAnswers = false;
		};
		for (var l = 0; l < uniqueKeys.length; l++) {
			if (uniqueKeys[l].toLowerCase() === "email") {
				this.get("LI-field-email_address").setAttribute("readonly", "readonly");
				// a bit superfluous if readonly but better be safe:
				this.eventPush(this.get("LI-field-email_address"), "change", this.closure(this, _f));
			}
		}

		var retrieved = this.retrievedAnswers = this.getValueForKey(params, "mag_retrieved_answers") === '1';
		this.retrievedNonKeyAnswers = this.getValueForKey(params, this.retrievedNonKeyAnsKey) === '1';
		var msg = this.getValueForKey(params, "mag_retrieved_ans_msg");

		for (var i = 0; i < inputs.length; i++) {
			var valSet = false;
			var inp = inputs[i];
			if (!inp.name) {
				continue;
			}
			var val = this.getValueForKey(params, inp.name);
			var hide = this.getValueForKey(params, inp.name + "_mag_hidden") === '1';
			if (val) {
				if (this.isValueType(inp.type)) {
					if (inp.name !== 'email_address') {
						if (val !== 'mag-answered') {
							inp.value = val;
							this.toggleLabelFloat(inp, true);
						}
						valSet = true;
					}
				} else if (this.isCheckboxType(inp.type)) {
					if (inp.className.indexOf("LI-opt-in-input") >= 0 && val.toLowerCase() === 'yes') {
						inp.checked = true;
						this.toggleEnum(inp);
						valSet = true;
					} else {
						var vals = val.split(delimiter);
						var chckbxs = this.getAllByName(inp.name);
						for (var _i = 0; _i < chckbxs.length; _i++) {
							var chckbx = chckbxs[_i];
							if (this.isObjectInArray(chckbx.value, vals)) {
								chckbx.checked = true;
								this.toggleEnum(chckbx);
								valSet = true;
							}
						}
					}
				} else if (this.isRadioType(inp.type)) {
					var opts = this.getAllByName(inp.name);
					for (var j = 0; j < opts.length; j++) {
						if (opts[j].value == val) {
							opts[j].checked = true;
							this.toggleEnum(opts[j]);
							valSet = true;
							break;
						}
					}
				} else if (this.isSelectType(inp.tagName)) {
					if (val === "mag-answered") {
						valSet = true;
					} else {
						for (var k = 0; k < inp.options.length; k++) {
							if (inp.options[k].value == val) {
								inp.selectedIndex = k;
								this.toggleLabelFloat(inp, true);
								valSet = true;
								break;
							}
						}
					}
				} else if (this.isFileType(inp.type)) {
					// TODO: implement me
				} else if (inp.name.indexOf('_dd') > 0) {
					// TODO: implement me
				} else if (inp.name.endsWith('_price')) {
					// TODO: implement me
				} else if (inp.name.indexOf('_mm') < 0 && inp.name.indexOf('_yy') < 0 && !inp.name.endsWith('_currency')) {
					// TODO: implement me
				}
				if (valSet) {
					this.addClassName(this.get("LI-fieldset-" + inp.name), "LI-retrieved");
					if (hide) this.hide(this.get("LI-fieldset-" + inp.name));
					this.evalQRules(inp);
				}
			}
		}//<-- closes for loop

		this.hideLoader();

		var nextPageIndex = this.getNextVisiblePageIndex(this.pageIndex + 1);

		if (retrieved) {

			var wrp = document.createElement('div');
			wrp.className = "LI-retrieved-welcome-back-wrp LI-hide";
			wrp.id = "LI-retrieved-welcome-back-wrp";

			var msgWrp = document.createElement('div');
			msgWrp.className = "LI-retrieved-msg-wrp";
			msgWrp.id = "LI-retrieved-msg-wrp";

			var msgCont = document.createElement('div');
			msgCont.className = "LI-retrieved-msg";
			msgCont.id = "LI-retrieved-msg";
			msgCont.innerHTML = msg ? msg : "Welcome back!";

			var btnWrp = document.createElement('div');
			btnWrp.id = "LI-retrieved-btn-wrp";
			btnWrp.className = "LI-retrieved-btn-wrp";

			var continueReview = document.createElement('button');
			var continueLeftOff = document.createElement('button');

			continueReview.type = "button";
			continueLeftOff.type = "button";

			continueReview.value = "Review answers and continue";
			continueLeftOff.value = "Continue";

			continueReview.id = "LI-retrieved-btn-continue-review";
			continueLeftOff.id = "LI-retrieved-btn-continue-left-off";

			continueReview.className = "LI-retrieved-btn";
			continueLeftOff.className = "LI-retrieved-btn";

			continueReview.innerHTML = continueReview.value;
			continueLeftOff.innerHTML = continueLeftOff.value;

			var leftOffIndex = this.getNextVisiblePageIndex(this.pageIndex + 1, true);

			// won't ever be < 0 once packageData has been refactored to only grab values from inputs on pages actually intentionally submitted
			if (leftOffIndex < 0) leftOffIndex = this.pages.length - 1;

			if (leftOffIndex > nextPageIndex) {
				var howTo = document.createElement('div');
				howTo.id = "LI-retrieved-how-to";
				howTo.className = "LI-retrieved-how-to";
				howTo.innerHTML = "Please choose how to proceed:";
				btnWrp.appendChild(howTo);
			}

			this.eventPush(continueLeftOff, "click", this.closure(this, this.retrievedGoToPage, leftOffIndex));
			btnWrp.appendChild(continueLeftOff);

			if (leftOffIndex > nextPageIndex) {
				btnWrp.appendChild(continueReview);
				this.eventPush(continueReview, "click", this.closure(this, this.retrievedGoToPage, nextPageIndex));
				continueLeftOff.value = "Continue where left off";
				continueLeftOff.innerHTML = continueLeftOff.value;
			}

			msgWrp.appendChild(msgCont);
			wrp.appendChild(msgWrp);
			wrp.appendChild(btnWrp);

			this.retrievedMsgNode = wrp;
			this.form.appendChild(this.retrievedMsgNode);

			var elmsOut = [];
			elmsOut.push(this.pages[this.pageIndex]);
			var elmsIn = [];
			elmsIn.push(this.retrievedMsgNode);

			this.slideIn(elmsOut, elmsIn, false, function() {return;});
			this.resize();

		} else {
			this.retrievableAnswers = false;
			this.goToPage(nextPageIndex);
		}

		this.maxPageIndexSubmit = retrieved ? leftOffIndex - 1 : nextPageIndex - 1;

		try {
			this.postPartialSubmit();
		} catch(e) {}
	},
	postEvalQRules : function() {
		return;
	},
	get : function(e, getAll) {
		if (!e) return null;
		var elm = [];
		if (!/^(?:\.|#).*/.test(e)) {
			e = '#' + e;
		}
		if (e.substring(0, 1) == '.') {
			elm = Array.prototype.slice.call(document.getElementsByClassName(e.substring(1)));
		} else if (e.substring(0, 1) == '#') {
			var eId = document.getElementById(e.substring(1));
			if (eId) {
				elm[0] = eId;
			}
		}
		if (getAll) {
			return elm;
		}
		if (elm && elm.length > 0) {
			return elm[0];
		}
		return null;
	},
	getFirstByName : function(name) {
		var elms = document.getElementsByName(name);
		if (elms && elms.length > 0) {
			return elms[0];
		}
		return null;
	},
	getFirstByNameOrId : function(id) {
		var elm = this.get(id);
		if (elm) {
			return elm;
		}
		return this.getFirstByName(id);
	},
	getAllByName : function(name) {
		return document.getElementsByName(name);
	},
    log : function(message, success, time) {
        var now = new Date().getTime();
        var baseTime = typeof this.dclTime === "number" && !isNaN(this.dclTime) && this.dclTime > 0 ? this.dclTime : now;
        var _time = typeof time === "number" && !isNaN(time) ? time : now - baseTime;
        if (this.debug && this.getLogContent()) {
            this.appendLogEntry(message, success, _time);
            if (typeof console !== "undefined" && console) {
                console.log("m +" + _time + ": " + message);
            }
        }
        this.logger.push([message, success, _time]);
    },
	startDebug : function() {
		this.debug = this.getQueryParam('_mdebug') != null || this.getCookie('_mdebug') != null;
		if (this.debug) {
			this.whenReady(this.closure(this, this.addLogPanel));
			this.setCookie('_mdebug', 1, 1, this.consentEssential);
		}
	},
    getDebugStartTime : function() {
        var now = new Date();
        try {
            return now.toLocaleString(undefined, {
                year: "numeric",
                month: "short",
                day: "2-digit",
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            });
        } catch (e) {
            return now.toLocaleString();
        }
    },
    getEventPoint : function(event) {
        event = event || window.event;

        if (event.touches && event.touches.length > 0) {
            return {
                x: event.touches[0].clientX,
                y: event.touches[0].clientY
            };
        }

        if (event.changedTouches && event.changedTouches.length > 0) {
            return {
                x: event.changedTouches[0].clientX,
                y: event.changedTouches[0].clientY
            };
        }

        return {
            x: event.clientX,
            y: event.clientY
        };
    },
    isLogPanelActionTarget : function(target, header) {
        while (target && target !== header) {
            var tagName = target.tagName ? target.tagName.toLowerCase() : "";
            if (tagName === "a" || tagName === "button" || tagName === "input" || tagName === "select" || tagName === "textarea") {
                return true;
            }
            target = target.parentNode;
        }
        return false;
    },
    clampLogPanelToViewport : function(panel) {
        if (!panel) {
            return;
        }

        var win = panel.ownerDocument.defaultView || this.win || window;
        var viewportWidth = win.innerWidth || panel.ownerDocument.documentElement.clientWidth;
        var viewportHeight = win.innerHeight || panel.ownerDocument.documentElement.clientHeight;

        var rect = panel.getBoundingClientRect();

        var width = Math.min(rect.width, viewportWidth);
        var height = Math.min(rect.height, viewportHeight);

        var left = Math.max(0, Math.min(rect.left, viewportWidth - width));
        var top = Math.max(0, Math.min(rect.top, viewportHeight - height));

        panel.style.width = Math.round(width) + "px";
        panel.style.height = Math.round(height) + "px";
        panel.style.left = Math.round(left) + "px";
        panel.style.top = Math.round(top) + "px";
        panel.style.right = "auto";
        panel.style.bottom = "auto";
    },
    makeLogPanelInteractive : function(panel, header) {
        if (!panel || !header) {
            return;
        }

        /*
         * The panel is shared by _micro and _olay. Only the script that first
         * creates it should attach the drag and resize handlers.
         */
        if (panel._mLogInteractionsInitialised === true) {
            return;
        }

        panel._mLogInteractionsInitialised = true;
        panel._mLogHeader = header;

        var doc = panel.ownerDocument;
        var win = doc.defaultView || this.win || window;
        var self = this;

        /*
         * Convert bottom/left positioning to explicit top/left positioning.
         * This makes dragging and bottom-right resizing predictable.
         */
        var initialRect = panel.getBoundingClientRect();

        panel.style.left = Math.round(initialRect.left) + "px";
        panel.style.top = Math.round(initialRect.top) + "px";
        panel.style.right = "auto";
        panel.style.bottom = "auto";

        header.style.cursor = "move";
        header.style.userSelect = "none";
        header.style.WebkitUserSelect = "none";
        header.style.MozUserSelect = "none";
        header.style.MsUserSelect = "none";
        header.style.touchAction = "none";

        var resizeHandle = doc.createElement("div");

        resizeHandle.title = "Resize debug log";

        resizeHandle.style.cssText =
            "position:absolute;" +
            "right:0;" +
            "bottom:0;" +
            "width:18px;" +
            "height:18px;" +
            "z-index:3;" +
            "cursor:nwse-resize;" +
            "touch-action:none;" +
            "user-select:none;" +
            "background:" +
            "linear-gradient(" +
            "135deg," +
            "transparent 0," +
            "transparent 45%," +
            "rgba(255,255,255,0.35) 46%," +
            "rgba(255,255,255,0.35) 55%," +
            "transparent 56%," +
            "transparent 65%," +
            "rgba(255,255,255,0.55) 66%," +
            "rgba(255,255,255,0.55) 75%," +
            "transparent 76%" +
            ");";

        panel.appendChild(resizeHandle);
        panel._mLogResizeHandle = resizeHandle;

        var dragging = false;
        var resizing = false;

        var startX = 0;
        var startY = 0;

        var startLeft = 0;
        var startTop = 0;

        var startWidth = 0;
        var startHeight = 0;

        var minimumWidth = 260;
        var minimumHeight = 160;

        var preventDefault = function(event) {
            if (event && event.preventDefault) {
                event.preventDefault();
            }

            if (event) {
                event.returnValue = false;
            }
        };

        var startDrag = function(event) {
            event = event || win.event;

            if (self.isLogPanelActionTarget(
                event.target || event.srcElement,
                header
            )) {
                return;
            }

            var point = self.getEventPoint(event);
            var rect = panel.getBoundingClientRect();

            dragging = true;
            resizing = false;

            startX = point.x;
            startY = point.y;
            startLeft = rect.left;
            startTop = rect.top;

            panel.style.left = Math.round(rect.left) + "px";
            panel.style.top = Math.round(rect.top) + "px";
            panel.style.right = "auto";
            panel.style.bottom = "auto";

            preventDefault(event);
        };

        var startResize = function(event) {
            event = event || win.event;

            var point = self.getEventPoint(event);
            var rect = panel.getBoundingClientRect();

            resizing = true;
            dragging = false;

            startX = point.x;
            startY = point.y;
            startWidth = rect.width;
            startHeight = rect.height;

            panel.style.left = Math.round(rect.left) + "px";
            panel.style.top = Math.round(rect.top) + "px";
            panel.style.right = "auto";
            panel.style.bottom = "auto";

            preventDefault(event);

            if (event.stopPropagation) {
                event.stopPropagation();
            }

            event.cancelBubble = true;
        };

        var move = function(event) {
            if (!dragging && !resizing) {
                return;
            }

            event = event || win.event;

            var point = self.getEventPoint(event);
            var viewportWidth =
                win.innerWidth ||
                doc.documentElement.clientWidth;

            var viewportHeight =
                win.innerHeight ||
                doc.documentElement.clientHeight;

            if (dragging) {
                var width = panel.offsetWidth;
                var height = panel.offsetHeight;

                var left = startLeft + point.x - startX;
                var top = startTop + point.y - startY;

                left = Math.max(
                    0,
                    Math.min(left, viewportWidth - width)
                );

                top = Math.max(
                    0,
                    Math.min(top, viewportHeight - height)
                );

                panel.style.left = Math.round(left) + "px";
                panel.style.top = Math.round(top) + "px";
            }

            if (resizing) {
                var rect = panel.getBoundingClientRect();

                var maximumWidth = Math.max(
                    minimumWidth,
                    viewportWidth - rect.left
                );

                var maximumHeight = Math.max(
                    minimumHeight,
                    viewportHeight - rect.top
                );

                var width =
                    startWidth + point.x - startX;

                var height =
                    startHeight + point.y - startY;

                width = Math.max(
                    minimumWidth,
                    Math.min(width, maximumWidth)
                );

                height = Math.max(
                    minimumHeight,
                    Math.min(height, maximumHeight)
                );

                panel.style.width = Math.round(width) + "px";
                panel.style.height = Math.round(height) + "px";
            }

            preventDefault(event);
        };

        var stop = function() {
            dragging = false;
            resizing = false;
        };

        if (header.addEventListener) {
            header.addEventListener("mousedown", startDrag, false);
            header.addEventListener("touchstart", startDrag, {
                passive: false
            });

            resizeHandle.addEventListener(
                "mousedown",
                startResize,
                false
            );

            resizeHandle.addEventListener(
                "touchstart",
                startResize,
                {
                    passive: false
                }
            );

            doc.addEventListener("mousemove", move, false);
            doc.addEventListener("touchmove", move, {
                passive: false
            });

            doc.addEventListener("mouseup", stop, false);
            doc.addEventListener("touchend", stop, false);
            doc.addEventListener("touchcancel", stop, false);

            win.addEventListener("resize", function() {
                self.clampLogPanelToViewport(panel);
            }, false);
        } else if (header.attachEvent) {
            header.attachEvent("onmousedown", startDrag);
            resizeHandle.attachEvent("onmousedown", startResize);
            doc.attachEvent("onmousemove", move);
            doc.attachEvent("onmouseup", stop);
            win.attachEvent("onresize", function() {
                self.clampLogPanelToViewport(panel);
            });
        }
    },
    showDeleteConfirmation : function() {
        var win = this.win || window;
        var panel = win ? win._mlog : null;
        if (!panel) {
            return;
        }
        var message = panel._mDeleteConfirmation;
        if (!message) {
            message = win.document.createElement("div");
            message.setAttribute("role", "status");
            message.setAttribute("aria-live", "polite");
            message.style.cssText =
                "flex:0 0 auto;" +
                "padding:5px;" +
                "border-top:1px solid rgba(255,255,255,0.2);" +
                "background-color:#3b3b3b;" +
                "color:#ffffff;" +
                "font-family:monospace;" +
                "box-sizing:border-box;";
            panel.appendChild(message);
            panel._mDeleteConfirmation = message;
        }
        message.textContent = "Deleted!";
        message.style.display = "block";
        if (panel._mDeleteConfirmationTimer) {
            win.clearTimeout(panel._mDeleteConfirmationTimer);
        }
        panel._mDeleteConfirmationTimer = win.setTimeout(function() {
            message.style.display = "none";
            panel._mDeleteConfirmationTimer = null;
        }, 600);
    },
    createLogPanelHeader : function() {
        var doc = this.win.document;
        var header = doc.createElement("div");
        var self = this;
        header.style.cssText =
            "position:relative;" +
            "z-index:2;" +
            "flex:0 0 auto;" +
            "padding:5px 36px 5px 5px;" +
            "background-color:#3b3b3b;" +
            "box-sizing:border-box;" +
            "border-bottom:1px solid rgba(255,255,255,0.2);";
        var title = doc.createElement("div");
        title.style.cssText =
            "font-family:monospace;" +
            "color:#f0f0f0;" +
            "overflow-wrap:anywhere;";
        title.innerHTML =
            "debug log started: " +
            this.getDebugStartTime();
        header.appendChild(title);
        var actions = doc.createElement("div");
        actions.style.cssText =
            "display:grid;" +
            "grid-template-columns:minmax(0,1fr) minmax(0,1fr);" +
            "grid-template-rows:auto auto;" +
            "column-gap:10px;" +
            "row-gap:2px;" +
            "padding-top:3px;" +
            "font-family:monospace;" +
            "color:#f0f0f0;";
        var addAction = function(label, handler) {
            var cell = doc.createElement("div");
            cell.style.cssText =
                "min-width:0;" +
                "white-space:nowrap;" +
                "overflow:hidden;" +
                "text-overflow:ellipsis;";
            var prefix = doc.createElement("span");
            prefix.innerHTML = "&nbsp;";
            var link = doc.createElement("a");
            link.href = "";
            link.innerHTML = label;
            link.style.cssText =
                "font-family:monospace;" +
                "color:#98d8ff;";
            link.onclick = function(event) {
                if (event && event.preventDefault) {
                    event.preventDefault();
                }
                handler();
                return false;
            };
            cell.appendChild(prefix);
            cell.appendChild(link);
            actions.appendChild(cell);
        };
        addAction("end debug session", function() {
            self.endAllDebug();
        });
        addAction("delete overlay cookies", function() {
            var win = self.win || window;
            var olay = null;
            var micro = null;
            try {
                olay = win._olay || (typeof _olay === "object" ? _olay : null);
            } catch (e) {}
            try {
                micro = win._micro || (typeof _micro === "object" ? _micro : null);
            } catch (e) {}
            if (olay && typeof olay.resetViewCookies === "function") {
                olay.resetViewCookies();
            } else if (micro && typeof micro.resetViewCookies === "function") {
                micro.resetViewCookies();
            }
            self.showDeleteConfirmation();
        });
        addAction("clear log", function() {
            self.clearLogPanel();
        });
        addAction("delete _muu", function() {
            self.deleteMuuCookies();
            self.showDeleteConfirmation();
        });
        header.appendChild(actions);
        var close = doc.createElement("button");
        close.id = "LI-debug-log-close";
        close.type = "button";
        close.title = "Close";
        close.setAttribute("aria-label", "Close");
        close.style.cssText =
            "position:absolute;" +
            "top:4px;" +
            "right:4px;" +
            "width:25px;" +
            "height:25px;" +
            "margin:0;" +
            "padding:3px;" +
            "border:0;" +
            "border-radius:2px;" +
            "background:transparent;" +
            "color:#ffffff;" +
            "cursor:pointer;" +
            "box-sizing:border-box;" +
            "line-height:0;";
        close.onclick = function(event) {
            if (event && event.preventDefault) {
                event.preventDefault();
            }
            self.closeLogPanel();
            return false;
        };
        close.innerHTML =
            "<svg " +
            "style=\"display:block;width:100%;height:100%;fill:currentColor;\" " +
            "viewBox=\"0 0 1024 1024\" " +
            "xmlns=\"http://www.w3.org/2000/svg\" " +
            "aria-hidden=\"true\" " +
            "focusable=\"false\">" +

            "<path class=\"LI-cookie-close-surround\" " +
            "d=\"M184.64768 836.34176c3.9936 3.9936 " +
            "9.23648 5.98016 14.47936 5.98016 " +
            "5.24288 0 10.48576-2.00704 " +
            "14.49984-6.00064l292.70016-293.04832 " +
            "292.70016 293.04832c3.9936 4.01408 " +
            "9.23648 6.00064 14.49984 6.00064 " +
            "5.24288 0 10.48576-2.00704 " +
            "14.47936-5.98016 8.00768-7.9872 " +
            "8.00768-20.95104 0.02048-28.95872L535.61344 " +
            "514.64192 828.0064 221.92128c7.9872-8.00768 " +
            "7.9872-20.97152-0.02048-28.95872-8.02816-8.00768-20.97152-8.00768-28.95872 " +
            "0.02048L506.30656 486.03136 213.6064 " +
            "192.98304c-8.00768-8.00768-20.97152-8.00768-28.95872-0.02048-8.00768 " +
            "7.9872-8.00768 20.95104-0.02048 28.95872l292.37248 " +
            "292.72064L184.6272 807.38304C176.64 " +
            "815.37024 176.64 828.35456 184.64768 " +
            "836.34176z\"></path>" +

            "<path class=\"LI-cookie-close-cross\" " +
            "d=\"M184.64768 836.34176c3.9936 3.9936 " +
            "9.23648 5.98016 14.47936 5.98016 " +
            "5.24288 0 10.48576-2.00704 " +
            "14.49984-6.00064l292.70016-293.04832 " +
            "292.70016 293.04832c3.9936 4.01408 " +
            "9.23648 6.00064 14.49984 6.00064 " +
            "5.24288 0 10.48576-2.00704 " +
            "14.47936-5.98016 8.00768-7.9872 " +
            "8.00768-20.95104 0.02048-28.95872L535.61344 " +
            "514.64192 828.0064 221.92128c7.9872-8.00768 " +
            "7.9872-20.97152-0.02048-28.95872-8.02816-8.00768-20.97152-8.00768-28.95872 " +
            "0.02048L506.30656 486.03136 213.6064 " +
            "192.98304c-8.00768-8.00768-20.97152-8.00768-28.95872-0.02048-8.00768 " +
            "7.9872-8.00768 20.95104-0.02048 28.95872l292.37248 " +
            "292.72064L184.6272 807.38304C176.64 " +
            "815.37024 176.64 828.35456 184.64768 " +
            "836.34176z\"></path>" +
            "</svg>";
        header.appendChild(close);
        return header;
    },
    addLogPanel : function() {
        if (!this.win._mlog) {
            var doc = this.win.document;
            var elm = doc.createElement("div");
            elm.style.cssText =
                "position:fixed;" +
                "z-index:2147483647;" +
                "bottom:30px;" +
                "left:10px;" +
                "background-color:rgba(0,0,0,0.97);" +
                "box-shadow:0 0 5px rgba(0,0,0,0.25);" +
                "border:1px solid rgba(255,255,255,0.18);" +
                "border-radius:3px;" +
                "width:330px;" +
                "height:360px;" +
                "min-width:260px;" +
                "min-height:160px;" +
                "max-width:calc(100vw - 2px);" +
                "max-height:calc(100vh - 2px);" +
                "font-size:10px;" +
                "color:#FFFFFF;" +
                "font-family:monospace;" +
                "line-height:12px;" +
                "scrollbar-color:#98d8ff dimgrey;" +
                "overflow:hidden;" +
                "box-sizing:border-box;" +
                "display:flex;" +
                "flex-direction:column;";
            var header = this.createLogPanelHeader();
            var content = doc.createElement("div");
            content.style.cssText =
                "position:relative;" +
                "flex:1 1 auto;" +
                "min-width:0;" +
                "min-height:0;" +
                "padding:3px 20px 3px 3px;" +
                "box-sizing:border-box;" +
                "overflow-y:auto;" +
                "overflow-x:hidden;";
            elm.appendChild(header);
            elm.appendChild(content);
            elm._mLogHeader = header;
            elm._mLogContent = content;
            this.win._mlog = elm;
            try {
                doc.body.appendChild(elm);
            } catch (e) {
                this.win._mlog = null;
                return;
            }
        }
        var sharedPanel = this.win._mlog;
        if (sharedPanel) {
            this.makeLogPanelInteractive(sharedPanel, sharedPanel._mLogHeader);
        }
        if (!this.logPanelReplayed) {
            this.logPanelReplayed = true;
            try {
                var existingLogger = this.logger.slice();
                for (var i = 0; i < existingLogger.length; i++) {
                    this.appendLogEntry(existingLogger[i][0], existingLogger[i][1], existingLogger[i][2]);
                }
            } catch (e) {}
        }
    },
    getLogContent : function() {
        if (this.win && this.win._mlog && this.win._mlog._mLogContent) {
            return this.win._mlog._mLogContent;
        }
        return null;
    },
    appendLogEntry : function(message, success, time) {
        var content = this.getLogContent();
        if (!content) {
            return;
        }
        var mess = "+" + time + ": " + message;
        var entry = this.win.document.createElement("div");
        entry.style.cssText =
            "color:#00ff00;" +
            "font-family:monospace;" +
            "padding-bottom:5px;" +
            "overflow-wrap:anywhere;" +
            "word-break:break-word;";
        if (typeof success === "boolean") {
            mess = "<span style='color:" + (success ? "#b8fb9e" : "#ff9e9e") + "'>" + mess + "</span>";
        }
        entry.innerHTML = "&gt; m " + mess;
        content.appendChild(entry);
    },
    clearLogPanel : function() {
        var content = this.getLogContent();
        if (content) {
            while (content.firstChild) {
                content.removeChild(content.firstChild);
            }
        }
        this.logger = [];
        try {
            if (typeof _olay === "object" && _olay !== null) {
                _olay.logger = [];
            }
        } catch (e) {}
    },
    closeLogPanel : function() {
        var win = this.win || window;
        var olay = null;
        var micro = null;
        try {
            olay = win._olay ||
                (typeof _olay === "object" ? _olay : null);
        } catch (e) {}
        try {
            micro = win._micro ||
                (typeof _micro === "object" ? _micro : null);
        } catch (e) {}
        /*
         * Debugging remains active and the logger arrays remain intact.
         * Reset these flags so that, if the panel is recreated, the
         * accumulated entries can be replayed into it.
         */
        if (olay) {
            olay.logPanelReplayed = false;
        }
        if (micro) {
            micro.logPanelReplayed = false;
        }
        if (win._mlog) {
            if (win._mlog.parentNode) {
                win._mlog.parentNode.removeChild(win._mlog);
            }
            win._mlog = null;
        }
    },
    removeDebugParameterFromUrl : function() {
        try {
            var win = this.win || window;
            var location = win.location;
            var history = win.history;
            if (!history || typeof history.replaceState !== "function") {
                return;
            }
            var href = location.href;
            var hash = location.hash || "";
            if (hash && href.substring(href.length - hash.length) === hash) {
                href = href.substring(0, href.length - hash.length);
            }
            var queryIndex = href.indexOf("?");
            if (queryIndex < 0) {
                return;
            }
            var path = href.substring(0, queryIndex);
            var query = href.substring(queryIndex + 1);
            var parts = query.split(/[&;]/);
            var remaining = [];
            for (var i = 0; i < parts.length; i++) {
                if (!parts[i]) {
                    continue;
                }
                var equalsIndex = parts[i].indexOf("=");
                var rawName = equalsIndex >= 0 ? parts[i].substring(0, equalsIndex) : parts[i];
                var name;
                try {
                    name = decodeURIComponent(rawName.replace(/\+/g, " "));
                } catch (e) {
                    name = rawName;
                }
                if (name !== "_mdebug") {
                    remaining.push(parts[i]);
                }
            }
            var newUrl = path;
            if (remaining.length > 0) {
                newUrl += "?" + remaining.join("&");
            }
            newUrl += hash;
            history.replaceState(history.state, win.document.title, newUrl);
        } catch (e) {}
    },
    endDebug : function() {
        this.endAllDebug();
    },
    endAllDebug : function() {
        var win = this.win || window;
        var olay = null;
        var micro = null;
        try {
            olay = win._olay || (typeof _olay === "object" ? _olay : null);
        } catch (e) {}
        try {
            micro = win._micro || (typeof _micro === "object" ? _micro : null);
        } catch (e) {}
        this.clearLogPanel();
        if (olay) {
            olay.debug = false;
            olay.logPanelReplayed = false;
            olay.logger = [];
            try {
                olay.setCookie("_mdebug", null, -365, olay.consentEssential);
            } catch (e) {}
        }
        if (micro) {
            micro.debug = false;
            micro.logPanelReplayed = false;
            micro.logger = [];
            try {
                micro.setCookie("_mdebug", null, -365, micro.consentEssential);
            } catch (e) {}
        }
        this.removeDebugParameterFromUrl();
        this.closeLogPanel();
    },
	getElementsByTagNames : function(tag_names, parent_node) {
		parent_node = parent_node || document;
		var elems = [];
		if (!Array.isArray(tag_names)) {
			tag_names = new Array(tag_names);
		}
		for (var i = 0; i < tag_names.length; i++) {
			var elemsFound = parent_node.getElementsByTagName(tag_names[i]);
			for (var j = 0; j < elemsFound.length; j++) {
				elems.push(elemsFound[j]);
			}
		}
		return elems;
	},
	getElementsByClassNames : function(class_names, parent_node) {
		parent_node = parent_node || document;
		if (!Array.isArray(class_names)) {
			class_names = new Array(class_names);
		}
		var elems = [];
		var elemsFound = parent_node.getElementsByTagName('*');
		for (var i = 0; i < class_names.length; i++) {
			var pattern = new RegExp('(?:^|\\s)' + class_names[i] + '(?:\\s|$)');
			for (var j = 0; j < elemsFound.length; j++) {
				if (elemsFound[j].className && pattern.test(elemsFound[j].className)) {
					elems.push(elemsFound[j]);
				}
			}
		}
		return elems;
	},
	addClassName : function(obj, className) {
		var pattern = new RegExp('(?:^|\\s)' + className + '(?:\\s|$)');
		if (obj) {
			if (!pattern.test(obj.className)) {
				obj.className += " " + className;
			}
		}
	},
	addClassNameToParentOf : function(obj, className) {
		if (obj && obj.parentElement) this.addClassName(obj.parentElement, className);
	},
	removeClassName : function(obj, className) {
		var pattern = new RegExp('(?:^|\\s)' + className + '(?:\\s|$)', 'g');
		if (obj) {
			if (obj.className && pattern.test(obj.className)) {
				obj.className = obj.className.replace(pattern, "").trim();
			}
		}
	},
	removeClassNameFromParentOf : function(obj, className) {
		if (obj && obj.parentElement) this.removeClassName(obj.parentElement, className);
	},
	args : {
		params : [],
		q : "",
		add : function(k, v) {
			if (k && v != null && v != undefined) {
				k = encodeURIComponent(k);
				v = encodeURIComponent(v);
				this.q += k + '=' + v + '&';
				this.params.push([k, v]);
			}
			return this;
		},
		remove : function(k) {
			if (k) {
				var v, _k = encodeURIComponent(k);
				var index = -1;
				for (var i = 0; i < this.params.length; i++) {
					if (this.params[i][0] === _k) {
						index = i;
						v = this.params[i][1];
						break;
					}
				}
				if (index >= 0) {
					this.params.splice(index, 1);
					this.q = this.q.replace(_k + '=' + v + '&', '');
					this.remove(k);
				}
			}
		},
		contains : function(k) {
			if (k) {
				var _k = encodeURIComponent(k);
				for (var i = 0; i < this.params.length; i++) {
					if (this.params[i][0] === _k)
						return true;
				}
			}
			return false;
		},
		toString : function() {
			return this.q.substring(0, this.q.length - 1);
		}
	},
    consentPackagingFallback : function() {
        return null;
    },
    applyConsentPackagingFallback : function() {
        if (this.consentObserved !== true || this.consentPackagingFallbackEnabled !== true || typeof this.consentPackagingFallback !== "function") {
            return false;
        }
        var state = null;
        try {
            state = this.consentPackagingFallback();
        } catch (e) {
            this.log("consent packaging fallback failed: " + e);
            return false;
        }
        if (!state || typeof state !== "object") {
            return false;
        }
        return this.setExternalConsentState(state);
    },
    packageData : function(noInput) {
		var args = this.args;
		args.params = [];
		args.q = "";

		args.add("site_id", this.ms);
		args.add("mg_ad", this.ma);
		args.add("layout_id", this.ml);
		args.add("layout_type", this.mlt);
		args.add("source_data", this.msd);
		if (this.mgclid) {
			args.add("_mgclid", this.mgclid);
		}
		if (this.mfbclid) {
			args.add("_mfbclid", this.mfbclid);
		}
		if (this.mobclid) {
			args.add("_mobclid", this.mobclid);
		}
		if (this.mtblci) {
			args.add("_mtblci", this.mtblci);
		}
		args.add("source_affiliate_id", this.msai);
		args.add("mg_auth", this.token);
		if ((this.mfl || this.mfln) && this.mflt) {
			args.add("traffic_layout_type", this.mflt);
			args.add("traffic_layout_id", this.mfl);
		}
		if (this.muu) {
			args.add("_muu", this.muu);
		}
		if (this.mlead) {
			args.add("_mlead", this.mlead);
		}
		args.add("basket_ad_id", this.fromAd);
		args.add("_r", this.referrer);
		args.add("client_lead_id", this.mcl);
		args.add("client", "microsite");
		args.add("_mpl", this.mpl);
		args.add("_mp", this.mp);
		if (this.retrievedNonKeyAnswers) {
			args.add(this.retrievedNonKeyAnsKey, '1');
		}

		var dateArray = ["_yy", "_mm", "_dd"];
		if (this.im.source) {
			args.add("source_id", this.im.source);
		}

		if (noInput !== true) {

			var findField = function(ary, name) {
				for (var f = 0; f < ary.length; f++) {
					if (ary[f].name == name) {
						return ary[f];
					}
				}
				return null;
			};

			for (var i = 0; i < this.pages.length; i++) {
				if (i > this.maxPageIndexSubmit) {
					break;
				} else {
					var fields = this.getElementsByTagNames(['input', 'textarea', 'select', 'password'], this.pages[i]);
					for (var loop1 = 0; loop1 < fields.length; loop1++) {
						var field = fields[loop1];
						if (!field.name) {
							continue;
						}
						if (this.isCheckType(field.type)) {
							if (field.checked) {
								args.add(field.name, field.value);
								//cons.ole.log("\t" + field.name + " : " + field.value);
							}
						} else if (this.isFileType(field.type)) {
							if (typeof this.fileUploadResps === 'object' && this.fileUploadResps !== null) {
								var r = this.fileUploadResps;
								Object.keys(r).forEach(function(k) {
									var _resp = r[k];
									if (_resp && _resp.params) {
										var p = _resp.params;
										Object.keys(p).forEach(function(_k) {
											if (field.name === _k) {
												var v = parseInt(p[_k], 10);
												if (!isNaN(v)) args.add(_k, v);
												//cons.ole.log("\t" + _k + " : " + v);
											}
										});
									}
								});
							}
						} else if (field.name.indexOf('_dd') > 0) {
							// add it to date array to be processed separately
							var fieldName = field.name.substring(0, field.name.length - 3);

							var value = "";
							for (var d = 0; d < dateArray.length; d++) {
								var f = findField(fields, fieldName + dateArray[d]);
								if (f) {
									var val = f.value;
									if (val.length == 1) {
										val = '0' + val;
									}
									value += encodeURIComponent(val) + "-";
								}
							}
							value = value.substring(0, value.length - 1);
							args.add(encodeURIComponent(fieldName), value);
							//cons.ole.log("\t" + encodeURIComponent(fieldName) + " : " + value);

						} else if (field.name.endsWith('_price')) {
							var fieldName2 = field.name.substring(0, field.name.length - '_price'.length);
							var c = findField(fields, fieldName2 + "_currency");
							var v = field.value;
							if (c) v = c.value + " " + v;
							args.add(fieldName2, v);
							//cons.ole.log("\t" + field.name + " : " + field.value);

						} else if (field.name.indexOf('_mm') < 0 && field.name.indexOf('_yy') < 0 && !field.name.endsWith('_currency')) {
							args.add(field.name, field.value);
							//cons.ole.log("\t" + field.name + " : " + field.value);
						}
					}
				}
			}
		}

        this.applyConsentPackagingFallback();
        if (this.consentObserved === true) {
            var consent = this.getEffectiveConsentState();
            args.add("mag_consent_observed", "1");
            args.add("mag_consent_set", consent.consentSet === true ? "1" : "0");
            args.add("consent_legitimate_interest", consent.consentSet === true && consent.legitimateInterest === true ? "1" : "0");
            args.add("consent_site_improvements", consent.consentSet === true && consent.siteImprovements === true ? "1" : "0");
            args.add("consent_advertising", consent.consentSet === true && consent.advertising === true ? "1" : "0");
        }

		this.appendUTMTags(args);
		this.packagedData = args.params;
		return args;
	},
	packageForFileUpload : function() {
		var args = this.packageData(true);
		var fd = new FormData();
		for (var i = 0; i < args.params.length; i++) {
			fd.append(args.params[i][0], args.params[i][1]);
		}
		return fd;
	},
	getValFromObj : function(o, k) {
		var r = null;
		if (o === Object(o)) {
			Object.keys(o).forEach(function(_k) {
				if (k === _k) {
					r = o[_k];
				}
			});
		}
		return r;
	},
	getDateFromStr : function(s) {
		// expected "2020-11-13" or "2020/11/13"
		if (s && typeof s === 'string') {
			s = s.replace(/\//g, "-");
			var y, m, d;
			var _y = /^(\d{4})-/.exec(s);
			var _m = /-(\d{2})-/.exec(s);
			var _d = /-(\d{2})$/.exec(s);
			if (_y && _m && _d) {
				y = parseInt(_y[1], 10);
				m = parseInt(_m[1], 10);
				d = parseInt(_d[1], 10);
				if (y && m && d) {
					var date = new Date(y, m - 1, d);
					if (date instanceof Date && !isNaN(date) && date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d) {
						return date;
					}
				}
			}
		}
		return null;
	},
	clearContents : function(elem) {
		if (elem) {
			while (elem.childNodes[0]) {
				elem.removeChild(elem.childNodes[0]);
			}
		}
	},
	applyPlaceholders : function() {
		var theform = this.form;
		if (!theform) {
			return;
		}
		var fields = this.getElementsByTagNames(['input'], theform);
		var hasPlaceholders = ('placeholder' in document.createElement('input'));
		if (!hasPlaceholders) {
			for (var i = 0; i < fields.length; i++) {
				try {
					if (fields[i].type && (fields[i].type == 'text' || fields[i].type == 'password')) {
						var label = fields[i].previousSibling;
						fields[i].title = label.innerHTML;
						this.eventPush(fields[i], 'focus', this.closure(fields[i], function() {
							if (this.value == this.title) {
								if (this.className.indexOf('_password') >= 0) {
									try {
										this.className = this.className.replace(' _password', '');
										this.type = 'password';
									} catch (e) {
									}
								}
								this.value = '';
							}
						}));
						var blurFunc = this.closure(fields[i], function() {
							if (this.value == '' || this.value == this.title) {
								if (this.type == 'password') {
									try {
										this.className += ' _password';
										this.type = 'text';
									} catch (e) {
									}
								}
								this.value = this.title;
							}
						});
						this.eventPush(fields[i], 'blur', blurFunc);
						blurFunc();
					}
				} catch (e) {
					/** @namespace err.fileName */
                    this.reportError(e.message, e.fileName || "unknown location", e.lineNumber || 0);
				}
			}
		}
	},
	typOptOutCallback : function(resp) {
		this.hideLoader();
		try {
			if (resp && resp.status && resp.params) {
				var k = this.getValueForKey(resp.params, "formKey");
				this.addKeyValueToObj(this.submitTypOptOutResps, k, resp);
				var elm = this.get("LI-fieldset-" + k);
				if (elm) {
					var m;
					if (resp.status === 'OK') {
						m = elm.getAttribute('data-cust-msg');
						m = typeof m === 'string' && m.length > 0 ? decodeURIComponent(m) : "Thank you. Your preferences have been updated.";
					} else {
						m = "An error occurred while processing your request. Please refer to one of our emails to update your preferences.";
					}
					elm.innerHTML = "<div id='LI-typ-opt-out-resp-" + k + "' class='LI-typ-opt-out-resp'>" + m + "</div>";
					this.fadeIn(elm, 300);
				}
			} else {
				this.addKeyValueToObj(this.submitTypOptOutResps, new Date().getTime().toString(), resp);
			}
		} catch (err) {
			this.reportError(err.message, err.fileName || "unknown location", err.lineNumber || 0);
		}
	},
	submitFormCallback : function(resp) {
		try {
			this.submitFormResp = resp;
			this.setSubmitPending(false);
			this.log('submitFormCallback: ' + resp.status, (resp.status == 'new'));
			if (resp.urls) {
				this.urls = resp.urls;
				this.track();
			}
			if (resp.status == 'new') {
				if (this.im.layoutType != "overlay") {
					if (typeof _gaq != "undefined") {
						_gaq.push(['_trackEvent', 'Lead', 'Success', this.title]);
					}
					/** @namespace ga */
					if (typeof ga != "undefined") {
						ga('send', 'event', 'Lead', 'Success', this.title);
					}
				}
				this.win.postMessage("_msuccess-" + this.ma, "*");
			} else if (resp.status == 'updated' || resp.status == 'duplicate') {
				if (this.im.layoutType != "overlay") {
					if (typeof _gaq != "undefined") {
						_gaq.push(['_trackEvent', 'Lead', 'AlreadyExists', this.title]);
					}
					if (typeof ga != "undefined") {
						ga('send', 'event', 'Lead', 'AlreadyExists', this.title);
					}
				}
				this.win.postMessage("_mregistered", "*");
			} else {
				if (this.im.layoutType != "overlay") {
					if (typeof _gaq != "undefined") {
						_gaq.push(['_trackEvent', 'Lead', 'Fail', this.title]);
					}
					if (typeof ga != "undefined") {
						ga('send', 'event', 'Lead', 'Fail', this.title);
					}
				}
				this.win.postMessage("_mfail", "*");
			}
			if (resp.redirect) {
				this.postSubmit();
				this.redirectUrl = resp.redirect;
				this.redirect();
			} else if (resp.message) {
				/** @namespace resp.surveyLayoutId */
				if ((resp.status == 'new' || resp.status == 'updated') && (resp.surveyLayoutId || resp.surveyAdGroupId)) {
					this.surveyId = resp.surveyLayoutId;
					this.surveyAdGroupId = resp.surveyAdGroupId;
					this.surveyAdCount = resp.surveyAdCount;
					this.showSurvey(this.surveyId, this.surveyAdGroupId, this.surveyAdCount, resp.params ? resp.params.lead : 0, resp.message);
				} else {
					this.showPage(resp.message);
				}
				this.postSubmit();
			}
		} catch (err) {
			this.reportError(err.message, err.fileName || "unknown location", err.lineNumber || 0);
		}
	},
	showSurvey : function(id, adGroup, adCount, lead, typ) {
		this.mlead = lead;
		this.typ = typ;
		this.surveyPage++;
		this.win.location.hash = 'page' + this.surveyPage;
		if (this.cache['survey'])
			this.surveyCallback(this.cache['survey']);
		else {
            var src = "//" + this.host + "/survey?jsonp=_micro.surveyCallback";
            src += (lead ? "&lead=" + lead : "");
            src += (this.surveyUtmCampaign ? "&utm_campaign=" + encodeURIComponent(this.surveyUtmCampaign) : "");
            src += (id ? "&layoutId=" + id : "");
            src += (this.ms ? "&_ms=" + this.ms : "");
            src += (this.mpl ? "&_mpl=" + this.mpl : "");
            src += (adGroup ? "&_mba=" + adGroup : "");
            src += (adCount ? "&adCount=" + adCount : "");
            src += "&_r=" + encodeURIComponent(this.page);
            this.script(src, true);
        }
	},
	surveyCallback : function(data) {
		/** @namespace data.survey.basketAdId */
		/** @namespace data.survey.limitPerPage */
		var container = this.get("mgform-response") || this.get("liform-response") || this.form;
		this.clearContents(container);

		if (!data.survey) {
			this.showPage(this.typ);
			this.endSurvey();
			return;
		}
		/** @namespace data.coregs */
		if (!data.coregs || data.coregs.length == 0) {
			this.showSurvey(this.surveyId, this.surveyAdGroupId, this.surveyAdCount, this.mlead, this.typ);
			return;
		}
		if (data.survey.basketAdId) {
			this.fromAd = data.survey.basketAdId;
		}
		if (data.css) {
			this.css(data.css);
		}

		var content = "";
		data.coregs.sort(function(a, b) {
			return b.html.indexOf('LI-coreg-notsponsored') - a.html.indexOf('LI-coreg-notsponsored');
		});
		var limit = data.survey.limitPerPage ? Math.min(data.coregs.length, data.survey.limitPerPage) : data.coregs.length;
		for (var i = 0; i < limit; i++) {
			var coreg = data.coregs.shift();
			content += coreg.html;
		}
		if (data.survey.limitPerPage) {
			if (data.coregs.length > 0) {
				this.cache['survey'] = data;
			} else {
				this.cache['survey'] = {};
			}
		}

		this.setForm();
		if (!this.form) {
			var frm = document.createElement('form');
			frm.id = 'LI-form';
			frm.innerHTML = content;
			container.appendChild(frm);
			container = frm;
		} else {
			container.innerHTML = content;
		}

		var lead = document.createElement('input');
		lead.name = 'lead';
		lead.type = 'hidden';
		lead.value = this.mlead;
		container.appendChild(lead);

		var fieldS = document.createElement('fieldset');
		fieldS.className = 'LI-fieldset';
		fieldS.id = 'LI-survey-submit';
		var submit = document.createElement('input');
		submit.type = "submit";
		submit.name = "submit";
		submit.value = "Continue the Survey";
		submit.className = "LI-submit LI-button";
		fieldS.appendChild(submit);
		container.appendChild(fieldS);

		this.updateSurveyProgress();

		this.scrollTo(0);
		this.initForm();
		this.initSurvey();
	},
	submitSurveyCallback : function(resp) {
		this.setSubmitPending(false);
		this.showSurvey(this.surveyId, this.surveyAdGroupId, this.surveyAdCount, this.mlead, this.typ);
	},
	showPage : function(content, targetElem, noScrollToResp) {
		var _targetElem = this.get(targetElem);
		var elem = _targetElem ? _targetElem : this.writeResponseDefault ? this.get("mgform-response") || this.get("liform-response") || this.get("olform-response") || this.form : null;
		if (elem) {
			this.replaceContent(elem, content);
			this.execScripts(elem);
			var noScroll = this.noScrollToResp || noScrollToResp;
			if (!noScroll) {
				this.scrollTo(this.getYPosition(elem));
			}
			return elem;
		}
	},
	optin : function(e) {
		if (/LI-coreg-[\d]+/.test(this.id) && !/LI-coreg-on/.test(this.className)) {
			var id = this.id.substr(9) + '_';
			var inputs = _micro.getElementsByTagNames(['input'], this);
			var optin = null;
			for (var i = 0; i < inputs.length; i++) {
				if (inputs[i].name && inputs[i].name == 'form') {
					inputs[i].value = id;
					optin = inputs[i];
					break;
				}
			}
			_micro.stopEvent(e);
			// optin
			_micro.removeClassName(this, 'LI-coreg-error');
			_micro.removeClassName(this, 'LI-coreg-off');
			_micro.addClassName(this, 'LI-coreg-on');
			if (!optin) {
				var inp = document.createElement('input');
				inp.name = 'form';
				inp.type = 'hidden';
				//replace this with id from json
				inp.value = id;
				this.appendChild(inp);
			}
			_micro.resize();
		}
	},
	optout : function(e) {
		if (/LI-coreg-on/.test(this.parentNode.className)) {
			_micro.stopEvent(e);
			var inputs = _micro.getElementsByTagNames(['input'], this.parentNode);
			for (var i = 0; i < inputs.length; i++) {
				if (inputs[i].name && inputs[i].name == 'form') {
					_micro.rm(inputs[i]);
					break;
				}
			}
			_micro.removeClassName(this.parentNode, 'LI-coreg-on');
		}
		_micro.removeClassName(this.parentNode, 'LI-coreg-error');
		_micro.addClassName(this.parentNode, 'LI-coreg-off');
	},
	forceOptout : function(e) {
		_micro.stopEvent(e);
		var inputs = _micro.getElementsByTagNames(['input'], this.parentNode);
		for (var i = 0; i < inputs.length; i++) {
			if (inputs[i].name && inputs[i].name == 'form') {
				_micro.rm(inputs[i]);
				break;
			}
		}
		_micro.removeClassName(this.parentNode, 'LI-coreg-error');
		_micro.removeClassName(this.parentNode, 'LI-coreg-on');
		_micro.addClassName(this.parentNode, 'LI-coreg-off');
	},
	initSurvey : function() {
		var elms = this.getElementsByClassNames(['LI-coreg'], this.form);
		for (var x = 0; x < elms.length; x++) {
			if (/LI-coreg-notsponsored/.test(elms[x].className)) {
				continue;
			}
			//remove optin element
			var inputs = this.getElementsByTagNames(['input'], elms[x]);
			for (var i = 0; i < inputs.length; i++) {
				if (inputs[i].name && inputs[i].name == 'form') {
					this.rm(inputs[i]);
				}
			}
			//add optin div

			this.eventPush(elms[x], 'click', this.optin);

			//add optin element
			var optbox = document.createElement('div');
			optbox.className = 'LI-coreg-optin';
			elms[x].appendChild(optbox);
			this.eventPush(optbox, 'click', this.optout);

			var optbox2 = document.createElement('div');
			optbox2.className = 'LI-coreg-optout';
			elms[x].appendChild(optbox2);
			this.eventPush(optbox2, 'click', this.forceOptout);
		}
	},
	isFieldVisible : function(obj) {
		if (!obj || !obj.offsetParent || obj.parentNode != obj.offsetParent) {
			return false;
		}
		return true;
	},
	getQueryParamFromURL : function(name, url) {
		if (url) {
			url = url.replace("?", "&"); // fix malformed urls
			var imParams = url.split(/&|;/);
			for (var i = 0; i < imParams.length; i++) {
				var imKV = imParams[i].split("=");
				if (imKV[0] == name && imKV.length > 1) {
					try {
						return this.cleanString(decodeURIComponent(imKV[1]), 100);
					} catch (e) {
						return null;
					}
				}
			}
		}
		return null;
	},
	getQueryParam : function() {
		var query = this.win.location.search.substring(1);
		for (var i = 0; i < arguments.length; i++) {
			var val = this.getQueryParamFromURL(arguments[i], query);
			if (val)
				return val;
		}
		return null;
	},
	getLongQueryParamFromURL : function(name, url, len) {
		if (url) {
			url = url.replace("?", "&"); // fix malformed urls
			var imParams = url.split(/&|;/);
			for (var i = 0; i < imParams.length; i++) {
				var imKV = imParams[i].split("=");
				if (imKV[0] == name && imKV.length > 1) {
					try {
						var l = parseInt(len, 10);
						return this.cleanString(decodeURIComponent(imKV[1]), typeof l === 'number' && l > 0 && l < 999 ? l : 999);
					} catch (e) {
						return null;
					}
				}
			}
		}
		return null;
	},
	getLongQueryParam : function() {
		var query = this.win.location.search.substring(1);
		for (var i = 0; i < arguments.length; i++) {
			var val = this.getLongQueryParamFromURL(arguments[i], query, 500);
			if (val)
				return val;
		}
		return null;
	},
	base64DecodeUnicode : function(s) {
		return decodeURIComponent(
			Array.prototype.map.call(_micro.win.atob(s), function(c) {
				return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
			}).join('')
		);
	},
	getPayloadFromJwt : function(t) {
		return JSON.parse(this.base64DecodeUnicode(t.split('.')[1].replace('-', '+').replace('_', '/')));
	},
	getInitParam : function(name) {
		if (this.im) {
			return this.im[name];
		}
		return null;
	},
	isPreview : function() {
		return this.getQueryParam("preview", "_mpreview") || this.im.preview;
	},
	appendUTMTags : function(args) {
		var found = false;
		for (var i = 0; i < this.utmTags.length; i++) {
			Object.keys(this.utms).forEach(this.closure(this, function(k) {
				if (this.utmTags[i] === k) {
					var v = this.utms[k];
					if (v) {
						if (typeof args === 'string') {
							args += args.indexOf(k) < 0 ? '&' + k + '=' + v : "";
						} else if (typeof args === 'object' && args.params) {
							args.add(k, v);
						}
						found = true;
					}
				}
			}));
		}
		if (!found) {
			var c = this.getCookie('_mutm');
			if (c) {
				var tgs = c.split('|');
				for (var j = 0; j < tgs.length; j++) {
					if (tgs[j]) {
						var t = tgs[j].split('=');
						if (t.length === 2) {
							if (typeof args === 'string') {
								args += args.indexOf(t[0]) < 0 ? '&' + tgs[j] : "";
							} else if (typeof args === 'object' && args.params) {
								args.add(t[0], t[1]);
							}
						}
					}
				}
			}
		}
		return args;
	},
	getUtm : function(utm) {
		var c = this.getCookie('_mutm');
		if (c) {
			var tgs = c.split('|');
			for (var i = 0; i < tgs.length; i++) {
				if (tgs[i]) {
					var t = tgs[i].split('=');
					if (t && t.length === 2) {
						if (t[0] === utm) {
							return t[1];
						}
					}
				}
			}
		}
		return null;
	},
	storeUTMTags : function() {
		var utm = [];
		for (var i = 0; i < this.utmTags.length; i++) {
			var v = this.getQueryParam(this.utmTags[i]);
			if (v) {
				this.addKeyValueToObj(this.utms, this.utmTags[i], this.cleanString(v, 100));
				utm.push(this.utmTags[i] + '=' + encodeURIComponent(this.cleanString(v, 100)));
			}
		}
		if (utm.length > 0) {
            this.setCookie('_mutm', utm.join("|"), 30, this.getCookiePurpose('_mutm'));
		}
	},
	replaceContent : function(elem, content) {
		var thediv = document.createElement('div');
		thediv.innerHTML = content;
		this.initResize(thediv);
		this.clearContents(elem);
		elem.appendChild(thediv);
		this.resize();
	},
	track : function() {
		this.trackingLoaded = false;
		var urls = this.urls;
		if (!urls || !urls.length) {
			this.setTrackingLoaded();
			return;
		}
		var url = urls.shift();
		url = url.replace("NOCACHE", "" + new Date().getTime());
		var func = function(e) {
			_micro.track();
			_micro.log("tag " + e.type + ": " + this.src, e.type == 'load');
		};
		if (url.indexOf('iframe:') == 0) {
			var frm = document.createElement('iframe');
			frm.style.width = 0;
			frm.style.height = 0;
			frm.style.display = 'none';
			frm.src = url.substring(7);
			frm.onload = func;
			frm.onerror = func;
			document.body.appendChild(frm);
		} else {
			var img = new Image();
			img.onload = func;
			img.onerror = func;
			img.src = url;
		}
	},
	setTrackingLoaded : function() {
		this.trackingLoaded = true;
	},
	canAccessFrame : function(obj) {
		try {
			var doc = obj.contentDocument || obj.contentWindow.document;
			var html = doc.body.innerHTML;
			return html;
		} catch (err) {
		}
		return false;
	},
	redirect : function() {
		if (this.redirectUrl && this.trackingLoaded || this.currentWait > this.maxWait) {
			if (this.redirectUrl.indexOf('?') == 0) {
				var toUrl = this.win.location.toString();
				var joiner = toUrl.indexOf('?') > 0 ? "&" : "?";
				this.redirectUrl = toUrl + joiner + this.redirectUrl.substring(1);
			}
			if (window.parent.location != top.location && this.canAccessFrame(window.parent)) {
				parent.document.location.href = this.redirectUrl;
			} else {
				top.location.href = this.redirectUrl;
			}
			return;
		}
		this.currentWait += this.waitStep;
		setTimeout(this.closure(this, this.redirect), this.waitStep);
	},
	whenReady : function(handler) {
		if (document.readyState == 'complete') {
			handler();
			return;
		}
		if (document.attachEvent) {
			document.attachEvent('onreadystatechange', function() {
				if (document.readyState == "complete") {
					document.detachEvent("onreadystatechange", arguments.callee);
					handler();
				}
			});
		} else if (document.addEventListener) {
			if (document.readyState == 'interactive') {
				handler();
				return;
			}
			document.addEventListener('DOMContentLoaded', handler, false);
		}
	},
	eventPush : function(obj, event, handler) {
		if (!obj)
			return;
		if (obj == window && event == 'load') {
			this.whenReady(handler);
			return;
		}
		if (obj.addEventListener) {
			obj.addEventListener(event, handler, false);
		} else if (obj.attachEvent) {
			obj.attachEvent('on' + event, handler);
		}
	},
	eventRemove : function(obj, event, handler) {
		if (!obj)
			return;
		if (obj.removeEventListener) {
			obj.removeEventListener(event, handler, false);
		} else if (obj.detachEvent) {
			obj.detachEvent('on' + event, handler);
		}
	},
	stopEvent : function(event) {
		if (event) {
			event = event || window.event;
			if (event.cancelBubble)
				event.cancelBubble = true;
			if (event.stopPropagation)
				event.stopPropagation();
			if (event.preventDefault)
				event.preventDefault();
		}
	},
	stopEventPropagation : function(event) {
		if (event) {
			event = event || window.event;
			if (event.cancelBubble)
				event.cancelBubble = true;
			if (event.stopPropagation)
				event.stopPropagation();
		}
	},
	rm : function(node) {
		if (node && node.parentNode) {
			node.parentNode.removeChild(node);
		}
	},
	displayLoader : function() {
		try {
			this.form.style.opacity = 0.3;
			//this.loaderNode = document.createElement('div');
			//this.loaderNode.style.width = this.loaderNode.style.height = '46px';
			//this.loaderNode.style.background = 'transparent url(//'+this.cdn+'/assets/static/wait_bg.png) no-repeat';
			//
			//var waiter = document.createElement('img');
			//waiter.src = '//'+this.cdn+'/assets/static/wait.gif';
			//waiter.style.width = waiter.style.height = '26px';
			//waiter.style.padding = '10px';
			//
			//this.loaderNode.appendChild(waiter);
			//this.form.parentNode.appendChild(this.loaderNode);
		} catch (err) {
			this.reportError(err.message, err.fileName || "unknown location", err.lineNumber || 0);
		}
	},
	displayLoaderNew : function(delay) {
		try {
			document.body.style.overflow = 'hidden';
			this.loaderNode = document.createElement('div');
			this.loaderNode.id = "LI-mag-loader-wrp";
			this.loaderNode.className = "LI-mag-loader-wrp";
			var loader = document.createElement('div');
			loader.id = "LI-mag-loader";
			loader.className = "LI-mag-loader";
			this.loaderNode.appendChild(loader);
			this.form.appendChild(this.loaderNode);

			var f = function() {
				var _loader = this.get("LI-mag-loader");
				if (this.loaderNode !== null && _loader) {
					try {
						this.loaderNode.style.backgroundColor = 'rgba(255,255,255,0.66)';
						_loader.style.opacity = 1;
					} catch(e) {}
				}
			};
			var d = parseInt(delay, 10);
			setTimeout(this.closure(this, f), isNaN(d) ? 500 : d);
		} catch (e) {
			this.reportError(err.message, err.fileName || "unknown location", err.lineNumber || 0);
		}
	},
	hideLoader : function() {
		this.rm(this.loaderNode);
		this.form.style.opacity = 'initial';
		document.body.style.overflow = 'initial';
	},
	setSubmitPending : function(pending, callback) {
		this.submitPending = pending;
		var submits = this.getElementsByClassNames(['LI-submit'], this.form);
		for (var j = 0; j < submits.length; j++) {
			submits[j].disabled = pending;
		}
		if (pending) {
			this.displayLoaderNew();
			if (typeof callback === 'function') {
				this.submitCallback = callback;
			}
		} else {
			this.hideLoader();
			this.submitCallback = null;
		}
	},
	fileUploadCallback : function(resp) {
		if (resp && resp.status) {
			this.fileUploadResp = resp;
			if (resp.status === 'OK' && resp.params) {
				Object.keys(resp.params).forEach(this.closure(this, function(k) {
					this.addKeyValueToObj(this.fileUploadResps, k.toString(), resp);
					var fileInput = this.get("LI-field-" + k.toString());
					if (fileInput) {
						this.hide("LI-upload-progress-" + k.toString());
						var uplddFile = this.get("LI-uploaded-file-" + k.toString());
						var uplddFileList = this.get("LI-uploaded-file-nme-" + k.toString());
						if (uplddFile && uplddFileList) {
							uplddFileList.innerHTML = fileInput.files[0].name;
							this.hide(fileInput);
							this.show(uplddFile);
						}
						this.addUploadedFileName(fileInput.id, fileInput.files[0].name);
					}
					this.log("fileUploadCallback: " + parseInt(resp.params[k], 10));
				}));
			} else {
				this.log("fileUploadCallback: !OK");
				if (this.fileInputBeingUploaded && this.fileInputBeingUploaded !== null) {
					try {
						this.hide("LI-upload-progress-" + this.fileInputBeingUploaded);
						var fileInput = this.get("LI-field-" + this.fileInputBeingUploaded);
						this.show(fileInput);
						this.show(this.get("LI-file-in-" + this.fileInputBeingUploaded));
						fileInput.value = null;
						if (fileInput.value) { //value=null for input type=file ignored on IE10
							fileInput.type = 'text';
							fileInput.value = null;
							fileInput.type = 'file';
						}
						this.addKeyValueToObj(this.fileUploadResps, this.fileInputBeingUploaded, resp);
						this.validate(fileInput);
						var err = this.getElementsByClassNames(["LI-error"], this.get("LI-fieldset-" + this.fileInputBeingUploaded))[0];
						if (err.innerHTML.indexOf("server error") < 0) err.innerHTML = err.innerHTML + this.fileUploadErrMsg;
					} catch(e) {}
				}
			}
		}
		this.fileInputBeingUploaded = null;
		this.fileUploadInProgress = false;
	},
	removeFile : function(obj) {
		if (obj && obj.id) {
			var fileInput = this.get(obj.id.replace("LI-file-rmv", "LI-field"));
			if (fileInput && fileInput.name) {
				var fileInLabel = this.get("LI-file-in-" + fileInput.name);
				var fileListCont = this.get("LI-uploaded-file-" + fileInput.name);
				var fileList = this.get("LI-uploaded-file-nme-" + fileInput.name);
				if (fileInLabel && fileListCont && fileList) {
					fileInput.value = null;
					if (fileInput.value) { //value=null for input type=file ignored on IE10
						fileInput.type = 'text';
						fileInput.value = null;
						fileInput.type = 'file';
					}
					this.show(fileInput);
					this.show(fileInLabel);
					this.hide(fileListCont);
					fileList.innerHTML = "&nbsp;";
					this.fileUploadResp = null;
					this.deleteFromObj(this.fileUploadResps, fileInput.name);
					this.deleteFromObj(this.uploadedFileNames, "LI-field-" + fileInput.name);
					this.toggleLabelFloat(fileInput, false);
					this.validate(fileInput);
				}
			}
		}
	},
	uploadFile : function(obj) {
		if (!obj) {
			if (this.fileInputClicked && this.fileInputClicked !== null) obj = this.fileInputClicked; // IE10
		}
		if (obj && obj.id) {
			var fileIn = this.get(obj.id);
			if (fileIn && fileIn.type && fileIn.type === 'file' && fileIn.name) {
				if (this.validate(fileIn)) {
					var fd = this.packageForFileUpload();
					var files = this.get(fileIn.id).files;
					for (var i = 0; i < files.length; i++) {
						var file = this.get(fileIn.id).files[i];
						fd.append(fileIn.name, file);
					}
					if (files.length > 0) {
						var fileInLabel = this.get("LI-file-in-" + fileIn.name);
						this.hide(fileInLabel);
						this.hide(fileIn);
						var err = this.getElementsByClassNames(["LI-error"], this.get("LI-fieldset-" + fileIn.name))[0];
						err.innerHTML = err.innerHTML.replace(this.fileUploadErrMsg, '');
						this.show("LI-upload-progress-" + fileIn.name);
						fd.append("jsonp", "_micro.fileUploadCallback");
						var uri = (this.host.indexOf(':') >= 0 ? "" : "https:") + "//" + this.host + "/file_upload";
						this.scriptXhr(uri, true, fd, true, fileIn.name);
					}
				}
			}
		}
	},
	submit : function(e) {
		this.stopEvent(e);
		if (this.submitted) {
			this.log('submit: skip');
			return false;
		}
		//if (this.submitTimer) {
		//	clearTimeout(this.submitTimer);
		//	this.submitTimer = null;
		//	this.log('cleared submitTimer...');
		//}

		if (this.pageIndex != this.controlPageIndex) {
			this.log("submit: pageIndex != controlPageIndex --> abort");
			return false;
		}
		if (this.pageIndex + 1 < this.pages.length) {
			this.log("submit: call nextPage()");
			this.nextPage();
			return false;
		}
		this.log('submit...');
		if (!this.validateAll()) {
			if (this.pendingValidation > 0) {
				this.log('submit: pending validation...');
				this.setSubmitPending(true, this.submit);
				//this.log('waiting 3 secs...');
				//this.submitTimer = setTimeout(this.closure(this, function(){this.pendingValidation=0;this.log('waiting 3 secs...');this.submit();}), 3000);
			} else {
				this.log('submit: validation failed');
				this.setSubmitPending(false);
			}
			return false;
		}
		if (!this.preSubmit()) {
			this.log('submit: failed preSubmit');
			if (this.hideLoaderOnFail) this.hideLoader();
			return false;
		}
		if (this.fileUploadInProgress) {
			this.log("submit: hold your horses, file upload in progress");
			this.hideLoader();
			return false;
		}
		if (this.verifyTelephonePending) {
			this.setSubmitPending(true, this.submit);
			return false;
		}
		if (this.hasSurvey())
			return this.submitSurvey();

		return this.submitForm();
	},
	submitForm : function() {
		this.maxPageIndexSubmit = this.pages.length - 1;
		this.submitted = true;
		this.log('submitForm...');
		var args = this.packageData();
		args.add("jsonp", "_micro.submitFormCallback");
		args.add("_completion", "complete");
		//console.log("submitForm packaged args: " + args.toString() + "\n\n");//charles
		if (this.cache['create_lead']) {
			this.submitFormCallback(this.cache['create_lead']);//!charles
		} else {
			this.script((this.host.indexOf(':') >= 0 ? "" : "https:") + "//" + this.host + "/create_lead?" + args, true);//!charles
		}
		this.submitEvent();
		return false;
	},
	saveProgress : function() {
		this.log('saveProgress...');
		var args = this.packageData();
		//console.log('saveProgress packaged args: ' + args.toString());//charles
		args.add("jsonp", "_micro.saveProgressCallback");
		args.add("_completion", "partial");
		this.script((this.host.indexOf(':') >= 0 ? "" : "https:") + "//" + this.host + "/create_lead?" + args, true);//!charles
	},
	saveProgressCallback : function(resp) {
		//var _retrieved = this.getValueForKey(resp.params, "mag_retrieved_answers");
		//cons.ole.log(resp.status + (resp.params.lead ? (" " + resp.params.lead) : ", no lead") + "; retrieved: '" + _retrieved + "'");
		var processRetrieved = false;
		if (resp && resp.params && resp.params.lead) {
			this.partialSubmitFormResp = resp;
			this.mlead = resp.params.lead;
			if (resp.token) this.token = resp.token;
			if (resp.status === 'new') {
				this.win.postMessage("_mpartialsuccess-" + this.ma, "*");
			}
			if (this.retrievableAnswers && this.pageIndex === 0) {
				if (resp.status === 'duplicate') {
					this.submitted = true;
					this.submitFormCallback(resp);
				} else {
					// dev test only: setTimeout(this.closure(this, this.processRetrievedParams, resp.params), 3000);
					processRetrieved = true;
					this.processRetrievedParams(resp.params);
				}
			}
		}
		if (!processRetrieved) {
			try {
				this.postPartialSubmit();
			} catch(e) {}
		}
	},
	submitSurvey : function() {
		this.submitted = true;
		this.log('submitSurvey...');
		var args = this.packageData();
		args.add("jsonp", "_micro.submitSurveyCallback");
		if (this.cache['create-survey'])
			this.submitSurveyCallback(this.cache['create-survey']);
		else
			this.script("https://" + this.host + "/create-survey?" + args, true);
		this.submitEvent();
		//return false;
	},
	isValueType : function(type) {
		return this.isObjectInArray(type, ["text", "textarea", "password", "email", "number", "tel"]);
	},
	isFileType : function(type) {
		return this.isObjectInArray(type, ["file"]);
	},
	isCheckType : function(type) {
		return this.isObjectInArray(type, ["checkbox", "radio"]);
	},
	isCheckboxType : function(type) {
		return type.toLowerCase() === "checkbox";
	},
	isRadioType : function(type) {
		return type.toLowerCase() === "radio";
	},
	isSelectType : function(tagName) {
		return tagName.toLowerCase() === "select";
	},
	isObjectInArray : function(obj, ary) {
		if (!ary || !obj) {
			return false;
		}
		for (var i = 0; i < ary.length; i++) {
			if (obj == ary[i]) {
				return true;
			}
		}
		return false;
	},
	setUpPages : function() {
		this.pageIndex = 0;
		this.pages = this.getElementsByClassNames(['LI-pagebreak']);
	},
	getPageIndexLocation : function(elm) {
		if (this.pages && elm) {
			for (var i = 0; i < this.pages.length; i++) {
				var found = this.pages[i].contains(elm);
				if (found) {
					if (this.pages[i].id && this.pages[i].id.indexOf("LI-pagebreak-") === 0) {
						var index = this.pages[i].id.slice("LI-pagebreak-".length - this.pages[i].id.length);
						index = parseInt(index, 10);
						if (!isNaN(index)) return index;
					}
				}
			}
		}
		return -1;
	},
	setControlPageIndex : function(index) {
		this.controlPageIndex = index;
		this.log("setControlPageIndex = " + index + "\n\n");
	},
	nextPage : function(allValid) {
		if (this.controlPageIndex === this.pageIndex) {
			this.log("nextPage: controlPageIndex === pageIndex --> proceed; allValid is " + allValid);
			if (allValid === true || this.validateAll()) {
				if (this.preSubmit()) {
					this.setSubmitPending(false);

					var nextIndex = this.getNextVisiblePageIndex(this.pageIndex + 1);
					this.maxPageIndexSubmit = nextIndex > 0 ? Math.max(nextIndex - 1, this.maxPageIndexSubmit) : this.pages.length - 1;

					if (nextIndex > 0) {
						this.log("nextPage: call saveProgress()\n\n");
						//console.log("nextPage: call saveProgress()\n\n");//charles
						this.saveProgress();
						if (!this.retrievableAnswers) {
							this.goToPage(nextIndex);
							this.win.postMessage("_mpage-" + (nextIndex), "*");
						} else {
							this.displayLoaderNew();
						}
					} else {
						this.log("nextPage: call submitForm");
						this.submitForm();
					}
				} else {
					this.log('nextPage: failed preSubmit');
				}
			} else {
				if (this.pendingValidation > 0) {
					this.log('nextPage: call setSubmitPending');
					this.setSubmitPending(true, this.nextPage);
					//this.log('waiting 3 secs...');
					//this.submitTimer = setTimeout(this.closure(this, function(){this.pendingValidation=0;this.log('waiting 3 secs...');this.submit();}), 3000);
				} else {
					this.log('nextPage: validation failed');
					this.setSubmitPending(false);
				}
			}
		} else {
			this.log("nextPage: controlPageIndex != pageIndex --> abort");
		}
		this.log("nextPage: complete");
	},
	getNextVisiblePageIndex : function(index, skipRetrieved) {
		if (index < this.pages.length) {
			var childr = this.pages[index].children;
			for (var i = 0; i < childr.length - 1; i++) {
				var clazzList = childr[i].classList;
				if (!clazzList.contains("LI-hide")
					&& !clazzList.contains("LI-skip-page")
					&& (this.retrievedAnswers ? !clazzList.contains("LI-optional") : true)
					&& (skipRetrieved ? !clazzList.contains("LI-retrieved") : true)) {
					return index;
				}
			}
			return this.getNextVisiblePageIndex(index + 1, skipRetrieved);
		}
		return -1;
	},
	goToPage : function(index, inDialogPreview) {
		if (index < this.pages.length) {
			this.log("goToPage...");

			this.rm(this.retrievedMsgNode);

			var top = this.getYPosition(this.pages[this.pageIndex]);
			var doScroll = this.isElementVisible(this.pages[this.pageIndex]);
			var elmsOut = this.getElementsByClassNames(['LI-pagebreak-' + this.pageIndex]);
			elmsOut.push(this.pages[this.pageIndex]);

			this.log("goToPage: pageIndex = " + index);
			this.previousPageIndex = this.pageIndex;
			this.pageIndex = index;

			var elmsIn = this.getElementsByClassNames(['LI-pagebreak-' + this.pageIndex]);
			elmsIn.push(this.pages[this.pageIndex]);

			this.slideIn(elmsOut, elmsIn, inDialogPreview, this.closure(this, this.setControlPageIndex, index));
			this.postNextPage();
			this.resize();
			if (this.scrollOnPageChange && doScroll) {
				this.scrollTo(top);
			}
		}
		this.log("goToPage: complete");
	},
	clearAnswers : function() {
		this.clearedAnswers = [];
		for (var i = 0; i < this.pages.length; i++) {
			if (i <= this.maxPageIndexSubmit) {
				continue;
			} else {
				var inputs = this.getElementsByTagNames(['input', 'textarea', 'select', 'password'], this.pages[i]);
				for (var j = 0; j < inputs.length; j++) {
					if (this.isCheckType(inputs[j].type) && inputs[j].checked) {
						this.clearedAnswers.push([inputs[j].type, inputs[j].id]);
						inputs[j].checked = false;
						this.toggleEnum(inputs[j]);
					} else if (this.isValueType(inputs[j].type) && inputs[j].value) {
						this.clearedAnswers.push([inputs[j].type, inputs[j].id, inputs[j].value]);
						inputs[j].value = "";
						this.toggleLabelFloat(inputs[j], false);
					} else if (this.isSelectType(inputs[j].tagName) && inputs[j].className.indexOf('LI-country') === -1 && inputs[j].selectedIndex && inputs[j].selectedIndex > 0) {
						this.clearedAnswers.push([inputs[j].tagName.toLowerCase(), inputs[j].id, inputs[j].selectedIndex]);
						inputs[j].selectedIndex = 0;
						this.toggleLabelFloat(inputs[j], false);
					}
				}
			}
		}
	},
	previousPage : function() {
		this.setSubmitPending(false);
		var index = this.qRules.length > 0 || this.retrievedAnswers ? this.getPreviousVisiblePageIndex(this.pageIndex - 1) : this.pageIndex - 1;
		if (this.maxPageIndexSubmitResetOnPreviousPage) {
			this.maxPageIndexSubmit = index;
			this.clearAnswers();
		}
		this.goToPage(index);
	},
	getPreviousVisiblePageIndex : function(index) {
		if (index > 0) {
			var childr = this.pages[index].children;
			for (var i = 0; i < childr.length - 1; i++) {
				if (!childr[i].classList.contains("LI-hide") && !childr[i].classList.contains("LI-skip-page") && (this.retrievedAnswers ? !childr[i].classList.contains("LI-optional") : true)) {
					return index;
				}
			}
			return this.getPreviousVisiblePageIndex(index - 1);
		}
		return 0;
	},
	slideIn : function(objOut, objIn, inDialogPreview, callback) {
		//set parent to overflow hidden, position relative,
		//set objOut and objIn to position absolute
		//set objIn to visibility: visible, opacity zero
		//show objIn
		//step
		//animate parent height to new height
		//update out top
		//update out opacity
		//update in top
		//update in opacity
		//finished
		//hide out

		var outTime = 133;
		var inTime = 488;
		if (inDialogPreview) {
			outTime = 1;
			inTime = 700;
		}
		this.log("slideIn: call fadeOut(fadeIn())");
		this.fadeOut(objOut, outTime, this.closure(this, function() { this.fadeIn(objIn, inTime, this.closure(this, callback), true); }), true);
	},
	isElementVisible : function(elem) {
		var top = this.getYPosition(elem);
		return this.win.pageYOffset < top && top < this.win.pageYOffset + this.getWindowHeight();
	},
	toggleLabelFloat : function(input, doFloat) {
		if (input) {
			var el;
			if (input.type.indexOf('select') >= 0) {
				doFloat |= input.selectedIndex > 0;
				el = this.getElementsByTagNames(['label'], input.parentNode.parentNode);
			} else if (this.isValueType(input.type) || this.isFileType(input.type)) {
				doFloat |= input.value != null && input.value != '';
				el = this.getElementsByTagNames(['label'], input.parentNode);
			} else {
				return;
			}
			if (el && el[0] && el[0].className.indexOf('LI-label') >= 0) {
				if (doFloat) {
					this.addClassName(el[0], 'LI-label-above');
				} else {
					this.removeClassName(el[0], 'LI-label-above');
				}
			}
		}
	},
	setSelectValue : function(id, val) {
		var inp = this.get(id);
		if (inp && this.isSelectType(inp.tagName)) {
			for (var i = 0; i < inp.options.length; i++) {
				if (inp.options[i].value.toLowerCase() == val.toLowerCase() || inp.options[i].innerHTML.toLowerCase() == val.toLowerCase()) {
					inp.selectedIndex = i;
					this.toggleLabelFloat(inp, val !== '');
					return true;
				}
			}
		}
		return false;
	},
	displayError : function(elem, directParentOnly) {
		try {
			if (this.showErrorText) {
				var erEl = elem.parentNode.parentNode;
				if (!directParentOnly && erEl && erEl.className && ~erEl.className.indexOf('LI-fieldset')) {
					this.addClassName(erEl, 'LI-error');
				} else {
					erEl = elem.parentNode;
					if (erEl && erEl.className && ~erEl.className.indexOf('LI-fieldset')) {
						this.addClassName(erEl, 'LI-error');
					}
				}
				setTimeout(this.closure(this, this.resize), 200);
			}
			if (this.showErrorIcon) {
				if (this.get("alert_" + elem.id)) {
					return;
				}
				var x = 15, y = -13, e = elem;
				if (elem.type) {
					if (this.isCheckType(elem.type)) {
						e = e.nextSibling;
					}
					x += e.offsetWidth - 45;
					y += e.offsetHeight / 2;
				}
				x += e.offsetLeft;
				y += e.offsetTop;
				var pop = this.popImage("alert_" + elem.id, '//' + this.cdn + '/assets/static/alert_medium.png', x, y);
				elem.parentNode.appendChild(pop);
			}
			if (!this.isElementVisible(elem)) {
				this.scrollToElem(elem);
			}

		} catch (err) {
			this.reportError(err.message, err.fileName || "unknown location", err.lineNumber || 0);
		}
	},
	removeError : function(elem, directParentOnly) {
		if (!elem)
			return;
		if (this.showErrorText) {
			var erEl = elem.parentNode.parentNode;
			if (!directParentOnly && erEl && erEl.className && ~erEl.className.indexOf('LI-fieldset')) {
				this.removeClassName(erEl, 'LI-error');
			} else {
				erEl = elem.parentNode;
				if (erEl && erEl.className && ~erEl.className.indexOf('LI-fieldset')) {
					this.removeClassName(erEl, 'LI-error');
				}
			}
			this.resize();
		}
		if (this.showErrorIcon) {
			this.rm(this.get('alert_' + elem.id));
		}
	},
	applyValidation : function() {
		if (this.form) {
			try {
                var options = {
                    root: this.form,
                    rootMargin: '0px',
                    threshold: 1.0
                };
                var observer = new IntersectionObserver(function (entries, observer) {
                    entries.forEach(function (_e) {
                    	if (_e.isIntersecting) {
                            _micro.adjustLabelHeight(_e.target);
                        }
                    })
                }, options);
            } catch(e){}
			var inputs = this.getElementsByTagNames(["input", "select", "textarea"], this.form);
			for (var j = 0; j < inputs.length; j++) {
				this.applyPrepop(inputs[j]);
				this.applyLabelBehaviour(inputs[j]);
				if (observer != null) {
                    observer.observe(inputs[j]);
                }
				this.applyInputValidation(inputs[j]);
				this.eventPush(inputs[j], 'focus', this.closure(this, this.fieldEvent));
				if (this.isCheckType(inputs[j].type)) {
					this.applyEnumBehaviour(inputs[j]);
				}
				if (inputs[j].className.indexOf('LI-country') >= 0) {
					this.applyCountryBehaviour(inputs[j]);
					this.eventPush(inputs[j], 'change', this.closure(this, this.countryVerifyTelephone, inputs[j].name));
				}
				this.evalQRules(inputs[j]);
			}
		}
	},
	applyCountryBehaviour : function(obj) {
		if (obj.type && obj.type.indexOf('select') >= 0) {
			this.eventPush(obj, 'change', this.closure(this, function(_obj) {
				var s = this.getCountryStatus();
				if (s.visibleCount === 1 || _obj.name.indexOf("telephone_number") === -1) {
					this.country = _obj.options[_obj.selectedIndex].value;
				} else if (_obj.name.indexOf("telephone_number") >= 0) {
					this.countryForTel = _obj.options[_obj.selectedIndex].value;
				}
			}, obj));
			for (var i = 0; i < obj.length; i++) {
				if (this.country == obj[i].value) {
					obj.selectedIndex = i;
					var l = document.querySelector("label[for='" + obj.id + "']");
					if (l) {
						l.classList.add("LI-label-above");
					}
				}
			}
		}
	},
	setCountry : function(code) {
		if (typeof code === 'string' && code.length === 2) {
			var found = false;
			var telCountryPresent = false;
			var c = this.getElementsByClassNames(["LI-country"], this.form);
			for (var i = 0; i < c.length; i++) {
				var _found = this.setSelectValue(c[i].id, code);
				if (_found) {
					telCountryPresent |= c[i].name.indexOf("telephone_number") >= 0;
				}
				found |= _found;
			}
			if (found || code.toUpperCase() === 'ZZ') {
				this.country = code.toUpperCase();
				if (telCountryPresent) {
					this.countryForTel = code.toUpperCase();
				}
				return;
			}
		}
		if (typeof _im === 'object' && _im.hasOwnProperty('country')) {
			this.country = _im.country;
		}
	},
	lightBoxEvent : function(e) {
		_micro.stopEvent(e);
		_micro.lightBox(this.href + "#");
		return false;
	},
	applyLightBox : function() {
		var elms = this.getElementsByClassNames(['LI-lightbox']);
		for (var i = 0; i < elms.length; i++) {
			if (elms[i].href) {
				this.eventRemove(elms[i], 'click', _micro.lightBoxEvent);
				this.eventPush(elms[i], 'click', _micro.lightBoxEvent);
			}
		}
	},
	applyDataLink : function() {
		var elms = this.getElementsByTagNames(['a'], this.im.root);
		for (var i = 0; i < elms.length; i++) {
			if (elms[i].href) {
				var func;
				if (elms[i].href.indexOf('#data-scroll-to-form') >= 0) {
					func = this.closure(this, this.scrollToForm);
				} else if (elms[i].href.indexOf('#data-microsite') >= 0) {
					//microsite url should be handled server side
				} else if (elms[i].href.indexOf('#data-overlay') >= 0) {
					var id = elms[i].href.split("#data-overlay:")[1];
					func = this.closure(this, this.loadOverlay, id);
				} else {
					continue;
				}
				this.eventRemove(elms[i], 'click', func);
				this.eventPush(elms[i], 'click', func);
			}
		}
	},
	applyPrepop : function(obj) {
		if (obj && obj.type) {
			var n = '_' + obj.name;
			var val = this.getQueryParam(n) || this.getInitParam(n) || this.getCookie(n);
			if (this.isValueType(obj.type)) {
				if (val && val != 'null') {
					obj.value = val;
				}
			} else if (obj.type.indexOf('select') >= 0) {
				if (val) {
					for (var i = 0; i < obj.options.length; i++) {
						if (obj.options[i].value.toLowerCase() == val.toLowerCase()) {
							obj.selectedIndex = i;
						}
					}
				}
			} else if (this.isCheckType(obj.type)) {
				if (val && val != 'null' && obj.value == val) {
					obj.checked = true;
				}
			}
		}
	},
	isElement : function(o) {
		return (typeof HTMLElement === "object" ? o instanceof HTMLElement : o && typeof o === "object" && o !== null && o.nodeType === 1 && typeof o.nodeName === "string");
	},
	getComputedStyle : function(elm, prop) {
		if (this.isElement(elm)) {
			return window.getComputedStyle(elm).getPropertyValue(prop);
		}
		return "";
	},
	applyInputValidation : function(obj) {
		if (obj && !this.isValueType(obj.type) && !this.isFileType(obj.type)) {
			this.eventPush(obj, 'blur', this.closure(this, function() { this.validate(obj) }, obj));
		}

		if (obj && this.isFileType(obj.type)) {
			this.eventPush(obj, 'input', this.closure(this, function() {
				this.fileUploadResp = null;
				if (obj.name) this.deleteFromObj(this.fileUploadResps, obj.name);
				if (this.validate(obj)) this.uploadFile(obj);
			}, obj));
		} else if (obj) {
			this.eventPush(obj, 'change', this.closure(this, function() { this.validate(obj, false, true, false) }, obj));
			if (obj.type && this.isRadioType(obj.type)) {
				this.eventPush(obj, 'focus', this.closure(this, function() { this.validate(obj, false, true, false) }, obj));
				if (this.isIOS && obj.id) {
					var l = document.querySelector("label[for='" + obj.id + "']");
					if (l) this.eventPush(l, 'click', this.closure(this, function() { this.validate(obj, false, true, false) }, obj));
				}
			}
		}

		if (obj.className.indexOf("validate_date") >= 0) {
			this.eventPush(obj, 'input', this.closure(this, function() {
				obj.value = obj.value.replace(/[e\+\-\.]/gi, "");
				if (/^00+$/.test(obj.value)) {
					obj.value = obj.value.replace(/^0+/gi, "0");
				}
			}, obj));
		}
		if (obj.className.indexOf("validate_global_telephone") >= 0 || obj.className.indexOf("verify_telephone_gbg") >= 0) {
			this.eventPush(obj, 'input', this.closure(this, function() {
				obj.value = obj.value.replace(/(^\+)|[^\d]+/g, "$1");
			}, obj));
		}
	},
	applyLabelBehaviour : function(input) {
		this.eventPush(input, 'input', this.closure(this, this.toggleLabelFloat, input, true));
		this.eventPush(input, 'blur', this.closure(this, this.toggleLabelFloat, input, false));
		//check height of label
		this.adjustLabelHeight(input);
		this.toggleLabelFloat(input, false);
	},
	adjustLabelHeight : function(input) {
		var el = document.querySelector("label[for='LI-field-" + input.name + "']");
		if (el) {
			var fs = parseInt(window.getComputedStyle(el, null).getPropertyValue('font-size').replace('px', ''), 10);
			var multi = Math.floor(el.clientHeight / fs) - 1;
			if (multi > 0) {
				input.style.paddingTop = (multi * fs) + 'px';
			}
		}
	},
	applyEnumBehaviour : function(obj) {
		if (obj) {
			this.toggleEnum(obj);
			this.eventPush(obj, 'change', this.closure(this, this.toggleEnum, obj));
			this.eventPush(obj, 'click', this.closure(this, this.toggleEnum, obj));
			this.eventPush(obj, 'focus', this.closure(this, this.toggleEnumFocus, obj, true));
			this.eventPush(obj, 'blur', this.closure(this, this.toggleEnumFocus, obj, false));
		}
	},
	toggleEnum : function(obj) {
		if (obj && obj.parentNode) {
			var elems = obj.parentNode.getElementsByTagName('input');
			for (var x = 0; x < elems.length; x++) {
				elems[x].nextSibling.className = elems[x].nextSibling.className.replace(/-(x|on|off)/, elems[x].checked ? '-on' : '-off');
			}
		}
	},
	toggleEnumFocus : function(obj, on) {
		if (on) {
			obj.nextSibling.className += ' LI-focus';
		} else {
			obj.nextSibling.className = obj.nextSibling.className.replace(' LI-focus', '');
		}
	},
	isEnumGroupChecked : function(obj) {
		var inputs = this.getElementsByTagNames(["input"], obj.parentNode);
		for (var i = 0; i < inputs.length; i++) {
			if (this.isCheckType(inputs[i].type) && inputs[i].checked && inputs[i].name == obj.name) {
				return true;
			}
		}
	},
	submitTypOptOut : function(obj) {
		if (obj) {
			this.fadeOut(obj.parentElement, 13);
			this.displayLoaderNew(33);
			this.log("submitTypOptOut...");
			var args = this.packageData(true);
			args.add("jsonp", "_micro.typOptOutCallback");
			var addParam = function(a, k) {
				var v = obj.getAttribute(a);
				if (typeof v === 'string') args.add(k, v);
			};
			addParam('data-opt-in-list', 'optOuts');
			addParam('data-adv-list', 'advIds');
			addParam('data-ad-list', 'adIds');
			addParam('data-mag-lead-id', 'leadId');
			var muu = obj.getAttribute('data-mag-session');
			if (typeof muu === 'string') {
				args.remove("_muu");
				args.add("_muu", muu);
			}
			args.add("formKey", obj.name);
			try {
				this.eventRemove(obj.nextSibling, 'click', this.typOptOutHandlers[obj.name]);
			} catch(e) {}
			if (parseInt(obj.parentElement.getAttribute('data-set-min-hght'), 10) === 1)
				obj.parentElement.style.minHeight = this.getComputedStyle(obj.parentElement, 'height');
			this.script((this.host.indexOf(':') >= 0 ? "" : "https:") + "//" + this.host + "/typ_opt_out?" + args, true);
		}
	},
	applyTypOptOut : function(obj) {
		if (obj && obj.nextSibling) {
			this.addKeyValueToObj(this.typOptOutHandlers, obj.name, this.closure(this, function() { this.submitTypOptOut(obj); }, obj));
			this.eventPush(obj.nextSibling, 'click', this.typOptOutHandlers[obj.name]);
		}
	},
	setUpTypOptOut : function() {
		var ins = this.getElementsByTagNames(["input"], this.get("LI-typ-opt-out"));
		for (var i = 0; i < ins.length; i++) {
			var n = 1;
			if (this.isRadioType(ins[i].type)) {
				n = parseInt(ins[i].id.replace("LI-field-" + ins[i].name, ''), 10);
				if (n % 2 !== 0 && ins[i].nextSibling)
					ins[i].nextSibling.style.cursor = 'initial';
			}
			if (this.isCheckboxType(ins[i].type) || n % 2 === 0)
				this.applyTypOptOut(ins[i]);
			this.applyEnumBehaviour(ins[i]);
		}
	},
	loadOverlay : function(id) {
		this.log("loadOverlay: init overlay");
		window['_mgo'] = window['_mgo'] || {
			host: this.host,
			site: this.site,
			skipPolicies: true
		};
		var plcy = {};
		plcy.layoutId = id;
		plcy.adId = this.ma;

		_mev.push(["onDemand", plcy]);
		_mev.push(["displayOnDemand"]);
		if (typeof _olay === 'undefined') {
			this.script('//' + this.cdn + '/in-overlay/loader.js', true);
		}
	},
	getYPosition : function(obj) {
		if (obj) {
			var rect = obj.getBoundingClientRect();
			return Math.max(rect.top + this.win.pageYOffset - 20, 0);
		}
		return 0;
	},
	scrollToForm : function() {
		this.scrollToElem(this.form);
	},
	scrollToElem : function(elm) {
		if (typeof elm == 'string') {
			elm = this.get(elm);
		}
		if (elm) {
			this.scrollTo(this.getYPosition(elm));
		}
	},
	scrollTo : function(y) {
		if (y < this.win.pageYOffset || y > this.win.pageYOffset + 250) {
			var fps = 60;
			var frames = 60 * 500 / 1000;
			var frequency = 1000 / fps;
			var from = this.win.pageYOffset;
			this.animateScroll(frequency, 1, frames, from, y, null);
		}
	},
	animateScroll : function(frequency, frame, limit, from, to, callback) {
		var f = frame;
		var delta = (to - from) * (1 + (-1 * Math.cos(f / limit * Math.PI))) / 2;
		this.win.scrollTo(0, from + delta);
		if (frame < limit) {
			f++;
			setTimeout(function() {
				_micro.animateScroll(frequency, f, limit, from, to, callback);
			}, frequency);
		} else if (callback instanceof Function) {
			callback();
		}
	},
	validateAll : function(noErrorMessage, _input) {
		this.log("validateAll...");
		if (this.form) {
			var inputs = this.getElementsByTagNames(["input", "select", "textarea"], this.form);
			var isValid = true;
			var scroll = 0;
			var top;
			for (var j = 0; j < inputs.length; j++) {
				var input = inputs[j];
				if (_input && _input.id && _input.id === input.id) {
					this.log("validateAll: skip validate for " + _input.id);
					continue;
				}
				var isValidLocal = this.validate(input, noErrorMessage, false, true);
				// if (!isValidLocal) {
				// 	top = this.getYPosition(input);
				// 	scroll = scroll == 0 ? top : Math.min(top,scroll);
				// }
				isValid &= isValidLocal;
			}
			try {
				if (!isValid) {
					this.formFailedEvent();
					if (this.showButtonError) {
						if (!this.get("alert_message")) {
							var elem = this.get("mgsubmit");
							var pop = this.popImage("alert_message", '//' + this.cdn + '/assets/static/alert_message.png', (elem.offsetLeft + elem.offsetWidth - 72), (elem.offsetTop + elem.offsetHeight - 72));
							elem.parentNode.appendChild(pop);
						}
					}
				}
			} catch (err) {
				this.reportError(err.message, err.fileName || "unknown location", err.lineNumber || 0);
			}
			if (this.hasSurvey()) {
				var elms = this.getElementsByClassNames(['LI-coreg'], this.form);
				for (var k = 0; k < elms.length; k++) {
					if (/LI-coreg-on|LI-coreg-off/.test(elms[k].className)) {
						this.removeClassName(elms[k], 'LI-coreg-error');
						continue;
					} else if (/LI-coreg-sponsored/.test(elms[k].className)) {
						this.addClassName(elms[k], 'LI-coreg-error');
						top = this.getYPosition(elms[k]);
						scroll = scroll == 0 ? top : Math.min(top, scroll);
						isValid = false;
					}
				}
			}
			if (!isValid && scroll > 0) {
				this.scrollTo(scroll);
			}
			this.log("validateAll: complete");

			return isValid;
		}
		return false;
	},
	trimAndSpaceClean : function(str) {
		var s = str.replace(/^\s+|\s+$/g, "");
		s = s.replace(/\s+/g, " ");
		if (s === str) {
			return s;
		}
		return this.trimAndSpaceClean(s);
	},
	countryStatus : {
		countries : [],
		telCountry : null,
		visibleCount : 0,
		nonTelVisible : false,
		reset : function() {
			this.visibleCount = 0;
			this.nonTelVisible = false;
		},
		toString : function() {
			return "visibleCount: " + this.visibleCount + ", nonTelVisible: " + this.nonTelVisible;
		}
	},
	getCountryStatus : function() {
		var s = this.countryStatus;
		s.reset();
		s.countries = this.getElementsByClassNames(["LI-country"], this.form);
		for (var i = 0; i < s.countries.length; i++) {
			var p = this.get("LI-fieldset-" + s.countries[i].name);
			if (p && !p.classList.contains("LI-hide")) {
				s.nonTelVisible = s.nonTelVisible || s.countries[i].name.indexOf("telephone_number") === -1;
				s.visibleCount++;
			}
			if (s.countries[i].name.indexOf("telephone_number") >= 0)
				s.telCountry = s.countries[i];
		}
		return s;
	},
	getTelephoneCountryKey : function(t, c) {
		return t + "_" + c;
	}, 
	selectCountry : function(displayError) {
		if (displayError === true && this.displayCountryIfInvalidTelephone)
			this.fadeIn(this.get("LI-fieldset-telephone_numberCountryCodeSelect"), 333, null, true);
		var s = this.getCountryStatus();
		var valid = true;
		for (var j = 0; j < s.countries.length; j++) {
			if (s.countries[j].name && (s.visibleCount === 1 || s.countries[j].name.indexOf("telephone_number") >= 0)) {
				var p = this.get("LI-fieldset-" + s.countries[j].name);
				if (p) {
					if (displayError === true && this.displayCountryIfInvalidTelephone && s.countries[j].name.indexOf("telephone_number") >= 0) {
						this.fadeIn(p, 333, null, true);
					}
					if (!p.classList.contains("LI-hide")) {
						if (displayError === true) {
							this.displayError(s.countries[j]);
							var ctry = s.countries[j]; 
							var f = function() { this.displayError(ctry); };
							setTimeout(this.closure(this, f), 3);
						} else {
							valid &= this.validate(s.countries[j], false, false, true);
						}
					}
				}
			}
		}
		return valid;
	},
	validate : function(input, noErrorMessage, moveToNextPage, forceValidation) {

		//this.log("validate: " + input.id);

		if (!this.isFieldVisible(input)) {
			//question is not visible so don't validate
			//this.log("validate: " + input.id + " hidden --> ignore");
			return true;
		}
		if (input.id.endsWith('_currency')) {
			return true;
		}
		var ucode = "\u00C0\u00C8\u00CC\u00D2\u00D9\u00E0\u00E8\u00EC\u00F2\u00F9\u00C1\u00C9\u00CD\u00D3\u00DA\u00DD\u00E1\u00E9\u00ED\u00F3\u00FA\u00FD\u00C2\u00CA\u00CE\u00D4\u00DB\u00E2\u00EA\u00EE\u00F4\u00FB\u00C3\u00D1\u00D5\u00E3\u00F1\u00F5\u00C4\u00CB\u00CF\u00D6\u00DC\u00E4\u00EB\u00EF\u00F6\u00FC\u00E7\u00C7\u00DF\u00D8\u00F8\u00C5\u00E5\u00C6\u00E6\u00DE\u00FE\u00D0\u00F0\u0104\u0105\u0106\u0107\u0118\u0119\u0141\u0142\u0143\u0144\u015A\u015B\u0179\u017A\u017B\u017C";
		var ucode2 = "\u2019";
		var ucode3 = "\u2018";
		var rules = {
			"validate_number": new RegExp("^$|^[\\d]*$", "i"),
			"validate_alpha": new RegExp("^$|^[a-zA-Z" + ucode + "]+[a-zA-Z\\s\'\\-" + ucode + "]*[a-zA-Z" + ucode + "]+$", "i"),
			"validate_alphanum": new RegExp("^[\\w\\d\\s\\t\\n€£$+_\\.,=;:\'\"\?" + ucode + ucode2 + ucode3 + "-]*$", "i"),
			"validate_alphanum_amp": new RegExp("^[\\w\\d\\s\\t\\n€£$&+_\\.,=;:\'\"\?" + ucode + ucode2 + ucode3 + "-]*$", "i"),
			"validate_decimal": new RegExp("^$|^[\\d]*\\.?[\\d]*$", "i"),
			"validate_notnull": new RegExp(".+", "i"),
			"validate_min2": new RegExp("^$|.{2,}", "i"),
			"validate_telephone": new RegExp("^$|(?!.*([0-9])\\1{4,11})(?!.*(12345|23456|34567|45678|56789|67890|09876|98765|87654|76543|65432|54321))(^(01)[0-9]{8,9}|^(?=^(020|023|024|028|029|070|071|072|073|074|075|07624|077|078|079|030|033|034|037|055|056))[0-9]{11})$"),
			"validate_mobile": new RegExp("^$|07[0-9]{9}$"),
			"validate_like_telephone": new RegExp("^$|(?=^.{4,20}$)(^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\\s\\./0-9]*$)"),
			"validate_regex_custom": new RegExp("^$|^[A-Za-z]{3}[0-9]{1}[A-Za-z]{3}[0-9]{1}$"),
			"validate_landline": new RegExp("^$|(?!^07)^[0-9]{10,11}$"),
			"validate_email": new RegExp("^$|^([0-9a-zA-Z]+[\\._&\'-])*[0-9a-zA-Z\\._&\'-]+@([0-9a-zA-Z-]{2,}[\\.])+[a-zA-Z]{2,6}$", "i"),
			"validate_password": new RegExp("^$|(?=.*[0-9]+.*)^[\\w\\d_\\.-]{7,}$", "i"),
			"validate_password_8": new RegExp("^$|(?!.*(0123|1234|2345|3456|4567|5678|6789|7890|0987|9876|8765|7654|6543|5432|4321|3210).*)(?=.*[0-9]+.*)^[\\w\\d_\\.-]{8,15}$", "i"),
			"validate_password_custom_1": new RegExp("^$|(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*\-])^[a-zA-Z0-9!@#$%^&*\-]{7,25}$"),
			"validate_password_custom_2": new RegExp("^$|(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])^[a-zA-Z0-9!@#$%^&*\-]{8,25}$"),
			"validate_postcode": new RegExp("^$|^[ ]*(BFPO[ c\\/o]?[ ]?[0-9]{1,4}|GIR[ ]?0AA|[A-PR-UWYZ]([0-9]{1,2}|([A-HK-Y][0-9]|[A-HK-Y][0-9]([0-9]|[ABEHMNPRV-Y]))|[0-9][A-HJKS-UW])[ ]*[0-9][ABD-HJLNP-UW-Z]{2})[ ]*$", "i"),
			"validate_postcode_full_or_outward": new RegExp("^$|^[ ]*(BFPO[ c\\/o]?[ ]?[0-9]{1,4}|GIR[ ]?0AA|[A-PR-UWYZ]([0-9]{1,2}|([A-HK-Y][0-9]|[A-HK-Y][0-9]([0-9]|[ABEHMNPRV-Y]))|[0-9][A-HJKS-UW])[ ]*([0-9][ABD-HJLNP-UW-Z]{2})?)[ ]*$", "i"),
			"validate_postcode_it": new RegExp("^$|^(000|001|010|011|020|021|030|031|040|041|050|051|060|061|070|071|080|081|090|091|100|101|110|111|120|121|130|131|138|139|140|141|150|151|160|161|170|171|180|181|190|191|200|201|208|209|210|211|220|221|230|231|238|239|240|241|250|251|260|261|268|269|270|271|280|281|288|289|290|291|300|301|310|311|320|321|330|331|340|341|350|351|360|361|370|371|380|381|390|391|400|401|410|411|420|421|430|431|440|441|450|451|460|461|470|471|478|479|480|481|500|501|510|511|520|521|530|531|540|541|550|551|560|561|570|571|580|581|590|591|600|601|610|611|620|621|630|631|638|639|640|641|650|651|660|661|670|671|700|701|710|711|720|721|730|731|740|741|750|751|760|761|800|801|810|811|820|821|830|831|840|841|850|851|860|861|870|871|880|881|888|889|890|891|898|899|900|901|910|911|920|921|930|931|940|941|950|951|960|961|970|971|980|981)\\d{2}$", "i")
		};
		var tempVal = null;
		if (input && input.type && !(this.isObjectInArray(input.type, ["submit", "hidden"]))) {
			if (input.className.indexOf("validate_telephone") >= 0) {
				input.value = input.value.replace(/[ \-\(\)]/g, "").replace(/\+44[0]{0,1}/, "0");
			}
			if (input.type == 'password' && input.id.indexOf('_confirmation') > 0) {
				// check for confirm pass
				var pass = this.get(input.id.replace('_confirmation', ''));
				if (pass) {
					var erEl = this.get(input.id + '_error');
					if (input.value && input.value != pass.value) {
						if (erEl) {
							erEl.style.display = 'block';
						} else {
							this.displayError(input);
						}
						if (tempVal) input.value = tempVal;
						return false;
					} else {
						if (erEl) {
							erEl.style.display = 'none';
						} else {
							this.removeError(input);
						}
					}
				}
			}
			if (this.isCheckType(input.type) && typeof input.className != 'undefined' && input.className.indexOf('validate_notnull') >= 0 && !input.checked && !this.isEnumGroupChecked(input)) {
				if (!noErrorMessage) {
					this.displayError(input);
				}
				this.evalQRules(input);
				return false;
			}
			if (this.isFileType(input.type)) {
				var files = input.files;
				if (files.length > 0) {
					var actualSizeB = 0;
					for (var i = 0; i < files.length; i++) {
						actualSizeB += files[i].size;
					}
					var maxAllowedB = 15 * 1024 * 1024;
					if (actualSizeB > maxAllowedB) {
						input.value = null;
						this.toggleLabelFloat(input, false);
						this.displayError(input);
						return false;
					}
					var customMax = /validate_file_max_(\d{1,8})/.exec(input.className);
					if (customMax) {
						var maxCustomB = parseInt(customMax[1], 10);
						if (!isNaN(maxCustomB) && maxCustomB > 0 && actualSizeB > maxCustomB) {
							input.value = null;
							this.toggleLabelFloat(input, false);
							this.displayError(input);
							return false;
						}
					}
					if (typeof this.fileUploadResps === 'object' && this.fileUploadResps !== null) {
						var p = this.fileUploadResps[input.name];
						if (p && typeof p === 'object' && p !== null && p.params) {
							var val = parseInt(p.params[input.name], 10);
							if (!isNaN(val)) {
								if (forceValidation) {
									this.displayError(input);
								}
								this.hide("LI-upload-progress-" + input.name);
								return false;
							}
						}
					} else if (forceValidation) {
						this.displayError(input);
						this.hide("LI-upload-progress-" + input.name);
						return false;
					}
				} else if (typeof input.className != 'undefined' && input.className.indexOf('validate_notnull') >= 0) {
					this.displayError(input);
					this.hide("LI-upload-progress-" + input.name);
					return false;
				}
			}
			if (input.type.indexOf('select') >= 0 && (input.selectedIndex < 0 || input.options[input.selectedIndex].value == "") && typeof input.className != 'undefined' && input.className.indexOf('validate_notnull') >= 0 && forceValidation) {
				if (!noErrorMessage) {
					this.displayError(input);
				}
				return false;
			}
			if (this.isValueType(input.type)) {
				if (input.value) {
					input.value = this.trimAndSpaceClean(input.value);
				}
				for (var x in rules) {
					if (typeof input.className != 'undefined' && input.className.search(new RegExp("\\b" + x + "\\b")) >= 0 && input.value.search(rules[x]) < 0) {
						if (!noErrorMessage) {
							if (input.id && (input.id.slice(-3) === "_dd" || input.id.slice(-3) === "_yy")) {
								this.displayError(input, true);
							} else {
								this.displayError(input);
							}
						}
						if (tempVal) input.value = tempVal;
						return false;
					}
				}
			}
			if (input.className.indexOf("validate_email") >= 0) {
				if (!this.verifyEmail(input)) {
					//don't show error
					if (tempVal) input.value = tempVal;
					return false;
				}
			}
			if (input.className.indexOf("validate_global_telephone") >= 0 || input.className.indexOf("verify_telephone_gbg") >= 0) {
				if (!this.selectCountry()) {
					this.displayError(input);
					return false;
				}
				var result = this.getValueForKey(this.verifyTelephoneResps, this.getTelephoneCountryKey(input.value, this.country));
				var verify = input.className.indexOf("validate_notnull") >= 0;
				if (!verify) {
					verify = input.value != '';
				}
				if (verify && this.verifyTelephonePending) {
					return false;
				}
				if (verify && result && result.status && result.hasOwnProperty('valid')) {
					if (result.status === 'OK' && result.valid === true) {
						verify = false;
					} else {
						this.selectCountry(true);
						this.displayError(input);
						return false;
					}
				}
				if (verify) {
					this.telephone = input.value;
					this.verifyTelephonePending = true;
					if (input.className.indexOf("validate_global_telephone") >= 0) {
						if (!this.verifyTelephone(input)) {
							//don't show error
							if (tempVal) input.value = tempVal;
							return false;
						}
					} else if (!this.verifyTelephone(input, true)) {
						//don't show error
						if (tempVal) input.value = tempVal;
						return false;
					}
				}
			}
			if (input.id.endsWith("_price")) {
				var iid = input.id.replace(/_price/, '');
				var c = this.get(iid + '_currency');
				if (c) {
					var cv = this.validate(c);
					if (!cv) {
						if (!noErrorMessage) {
							this.displayError(input);
						}
						return false;
					}
				}
			}
			if (input.className.indexOf("validate_date") >= 0) {
				var id = input.id.replace(/(?:_dd|_mm|_yy)/, '');
				var dd = parseInt(this.get(id + '_dd').value, 10);
				var mm = parseInt(this.get(id + '_mm').value, 10);
				var yy = parseInt(this.get(id + '_yy').value, 10);

				var dayValid = true;
				var monthValid = true;
				var yearValid = true;
				var dateValid = true;
				var dateRequired = true;
				var today = new Date();

				var legacyForm = input.id.slice(-3) === '_mm' ? input.parentElement.parentElement.tagName === "FIELDSET" : input.parentElement.tagName === "FIELDSET";

				if (isNaN(dd)) {
					if (this.get(id + "_dd").className.indexOf("validate_notnull") >= 0 && forceValidation) {
						dayValid = false;
					}
				}

				if (isNaN(mm)) {
					if (this.get(id + "_mm").className.indexOf("validate_notnull") >= 0 && forceValidation) {
						monthValid = false;
					}
				}

				if (isNaN(yy)) {
					if (this.get(id + "_yy").className.indexOf("validate_notnull") >= 0) {
						if (forceValidation) {
							yearValid = false;
						}
					} else if (isNaN(dd)) {
						dateRequired = false;
					}
				}

				if ((/^0\d{3,}$/.test(this.get(id + '_yy').value)) || (yy < 1 || (yy > 99 && yy < today.getFullYear() - 110) || yy > today.getFullYear() + 99)) {
					this.displayError(this.get(id + "_yy"), true);
					yearValid = false;
				}

				if (yy > 0 && yy < 100) {
					if (yy + 2000 > today.getFullYear()) {
						this.get(id + '_yy').value = 1900 + yy;
					} else {
						this.get(id + '_yy').value = 2000 + yy;
					}
					yy = this.get(id + '_yy').value;
				}

				if (!isNaN(dd) && !/^0[1-9]$/.test(this.get(id + '_dd').value) && !/^(?:[1-9]|[12][0-9]|3[01])$/.test(this.get(id + '_dd').value)) {
					this.displayError(this.get(id + '_dd'), true);
					dayValid = false;
				} else if (dd >= 1 && dd <= 31) {
					if (dd == 31 && (mm == 4 || mm == 6 || mm == 9 || mm == 11)) {
						this.displayError(this.get(id + '_dd'), true);
						this.displayError(this.get(id + '_mm'));
						return false;
					}
					if ((dd == 30 || dd == 31) && mm == 2) {
						this.displayError(this.get(id + '_dd'), true);
						this.displayError(this.get(id + '_mm'));
						return false;
					}
					if (dd == 29 && mm == 2 && (!isNaN(yy) && yy % 4 != 0)) {
						this.displayError(this.get(id + '_dd'), true);
						this.displayError(this.get(id + '_mm'));
						this.displayError(this.get(id + '_yy'), true);
						return false;
					}
					if (!legacyForm && (isNaN(mm) || isNaN(yy))) {
						this.removeError(this.get(id + "_dd"), true);
					}
				} else if (dd < 1 || dd > 31) {
					this.displayError(this.get(id + '_dd'), true);
					dayValid = false;
				}

				if (input.id && input.id.indexOf("date_of_birth") >= 0) {
					if (yy < today.getFullYear() - 110 || yy > today.getFullYear()) {
						this.displayError(this.get(id + '_yy'), true);
						yearValid = false;
					}
				}

				if (!legacyForm) {
					if (dayValid) {
						this.removeError(this.get(id + '_dd'), true);
					}

					if (monthValid) {
						this.removeError(this.get(id + '_mm'));
					}
					if (yearValid) {
						this.removeError(this.get(id + '_yy'), true);
					}
				}

				if (!dayValid || !monthValid || !yearValid) {
					if (legacyForm) {
						this.displayError(input);
					}
					return false;
				}

				var date = new Date(yy, mm - 1, dd);
				if (isNaN(date) || date.getFullYear() != yy || date.getMonth() != (mm - 1) || date.getDate() != dd) {
					dateValid = false;
				}

				if (forceValidation && !dateValid) {
					if (dateRequired) {
						if (!noErrorMessage) {
							this.displayError(this.get(id + '_dd'), true);
							this.displayError(this.get(id + '_mm'));
							this.displayError(this.get(id + '_yy'), true);
						}
						return false;
					} else {
						var l = document.querySelector("label[for='" + id + "_mm']");
						if (l) {
							l.classList.remove("LI-label-above");
						}
						this.get(id + '_mm').value = legacyForm ? "Month" : "";
					}
				}

				if (dateValid && dateRequired) {
					if (input.id.indexOf("date_of_birth") >= 0) {
						var date110YAgo = new Date();
						date110YAgo.setFullYear(today.getFullYear() - 110);
						if (date.getTime() < date110YAgo.getTime() || date.getTime() > today.getTime()) {
							this.displayError(this.get(id + '_dd'), true);
							this.displayError(this.get(id + '_mm'));
							this.displayError(this.get(id + '_yy'), true);
							return false;
						}
					}

					var minAge = /validate_date_min_age_(\d{1,2})/.exec(input.className);
					if (minAge) {
						var age = parseInt(minAge[1], 10);
						if (age && age > 0) {
							var d = new Date();
							d.setFullYear(today.getFullYear() - age);
							d.setHours(0, 0, 0);
							if (date.getTime() > d.getTime()) {
								this.displayError(this.get(id + '_dd'), true);
								this.displayError(this.get(id + '_mm'));
								this.displayError(this.get(id + '_yy'), true);
								return false;
							}
						}
					}

					var maxAge = /validate_date_max_age_(\d{1,3})/.exec(input.className);
					if (maxAge) {
						var age2 = parseInt(maxAge[1], 10);
						if (age2 && age2 > 0) {
							var d2 = new Date();
							d2.setFullYear(today.getFullYear() - age2 - 1);
							d2.setHours(0, 0, 0);
							if (date.getTime() < d2.getTime()) {
								this.displayError(this.get(id + '_dd'), true);
								this.displayError(this.get(id + '_mm'));
								this.displayError(this.get(id + '_yy'), true);
								return false;
							}
						}
					}

					// only accept a date that's equal to or after the start date
					var startDate = /validate_date_start_(\d{4}-\d{2}-\d{2})/.exec(input.className);
					if (startDate) {
						var d3 = new Date(startDate[1]);
						d3.setHours(0);
						if (d3.getTime() > date.getTime()) {
							this.displayError(this.get(id + '_dd'), true);
							this.displayError(this.get(id + '_mm'));
							this.displayError(this.get(id + '_yy'), true);
							return false;
						}
					}

					// only accept a date that's before or equal to the end date
					var endDate = /validate_date_end_(\d{4}-\d{2}-\d{2})/.exec(input.className);
					if (endDate) {
						var d4 = new Date(endDate[1]);
						d4.setHours(0);
						if (d4.getTime() < date.getTime()) {
							this.displayError(this.get(id + '_dd'), true);
							this.displayError(this.get(id + '_mm'));
							this.displayError(this.get(id + '_yy'), true);
							return false;
						}
					}

					// only accept a date that's equal to or after today + offset (where offset can be a negative value)
					// if offset is -1 --> only accept yesterday, today, or a future date
					// if offset is 0 --> only accept today or a future date
					// if offset is 1 --> only accept tomorrow or a later date
					var startOffset = /validate_date_start_offset_(-?\d{1,4})/.exec(input.className);
					if (startOffset) {
						var d5 = new Date();
						var offset = parseInt(startOffset[1], 10);
						d5.setDate(today.getDate() + offset - 1);
						d5.setHours(0, 0, 0);
						if (d5.getTime() > date.getTime()) {
							this.displayError(this.get(id + '_dd'), true);
							this.displayError(this.get(id + '_mm'));
							this.displayError(this.get(id + '_yy'), true);
							return false;
						}
					}

					// only accept a date that's before or equal to today + offset (where offset can be a negative value)
					// if offset is -1 --> only accept a past date up to and including yesterday
					// if offset is 0 --> only accept a past or today
					// if offset is 1 --> only accept a past date, today or tomorrow
					var endOffset = /validate_date_end_offset_(-?\d{1,4})/.exec(input.className);
					if (endOffset) {
						var d6 = new Date();
						var offset2 = parseInt(endOffset[1], 10);
						d6.setDate(today.getDate() + offset2);
						d6.setHours(0, 0, 0);
						if (d6.getTime() < date.getTime()) {
							this.displayError(this.get(id + '_dd'), true);
							this.displayError(this.get(id + '_mm'));
							this.displayError(this.get(id + '_yy'), true);
							return false;
						}
					}

					// date seems valid if we got this far so...
					this.removeError(this.get(id + '_dd'), true);
					this.removeError(this.get(id + '_mm'));
					this.removeError(this.get(id + '_yy'), true);
				}
			}
			if (input.type == 'button') {
				if (input.className.indexOf("validate_clicked") >= 0) {
					if (!input.disabled) {
						if (!noErrorMessage) {
							this.displayError(input);
						}
						return false;
					}
				}
			}
			var min = /validate_min_(-?[0-9.]+)/.exec(input.className);
			if (min && Number(input.value) < Number(min[1])) {
				this.displayError(input);
				return false;
			}
			var max = /validate_max_(-?[0-9.]+)/.exec(input.className);
			if (max && Number(input.value) > Number(max[1])) {
				this.displayError(input);
				return false;
			}

			// valid from here
			this.removeError(input);
		}

		this.evalQRules(input);

		if (!forceValidation && moveToNextPage) {
			if (input.className.indexOf("auto_next_page") >= 0 && this.pageIndex + 1 < this.pages.length) {
				//this.log("validate: A. " + input.id + " valid, auto-next-page; call validateAll");
				if (this.validateAll(true, input)) {
					//this.log("validate: B. " + input.id + "; all valid call nextPage(true)");
					var f = function() { this.nextPage(true); };
					setTimeout(this.closure(this, f), 3);
					//this.log("validate: C. " + input.id + "; complete");
					return true;
				}
			}
		}
		//this.log("validate: D. " + input.id + " valid, NOT auto-next-page; complete");
		return true;
	},
	getInputVals : function(obj) {
		var vals = [];
		if (obj && obj.type) {
			if (this.isValueType(obj.type)) {
				vals.push(obj.value);
			} else if (this.isCheckType(obj.type)) {
				var inputs = this.getElementsByTagNames(["input"], obj.parentNode);
				for (var i = 0; i < inputs.length; i++) {
					if (this.isCheckType(inputs[i].type) && inputs[i].checked && inputs[i].name == obj.name) {
						vals.push(inputs[i].value);
					}
				}
			} else if (obj.type.indexOf('select') >= 0 && obj.selectedIndex >= 0) {
				vals.push(obj.options[obj.selectedIndex].value);
			}
		}
		return vals;
	},
	evalQRules : function(obj) {
		var show = true;
		var targets = [];
		var targetRules = [];
		for (var x = 0; x < this.qRules.length; x++) {
			if (this.qRules[x][1].replace(/_(dd|mm|yy)$/, '') == obj.name.replace(/_(dd|mm|yy)$/, '')) {
				targets.push(this.qRules[x][0]);
				targetRules.push(this.qRules[x]);
			}
		}
		for (var y = 0; y < targets.length; y++) {
			for (var z = 0; z < this.qRules.length; z++) {
				if (this.qRules[z][0].replace(/_(dd|mm|yy)$/, '') == targets[y] && this.qRules[z][1].replace(/_(dd|mm|yy)$/, '') != obj.name.replace(/_(dd|mm|yy)$/, '')) {
					targetRules.push(this.qRules[z]);
				}
			}
		}
		for (var i = 0; i < targets.length; i++) {
			show = true;
			for (var k = 0; k < targetRules.length; k++) {
				if (targetRules[k][0] == targets[i]) {
					show &= this.isQRuleValid(targetRules[k]);
				}
			}
			var _obj = this.getFirstByName(targets[i]);
			if (_obj) {
				this.showHideInput(_obj, show);
			} else {
				_obj = this.get(targets[i]);
				if (!_obj) _obj = this.get("LI-fieldset-" + targets[i]);
				this.showHide(_obj, show);
			}
		}
		try {
			this.postEvalQRules();
		} catch(e) {}
	},
	isQRuleValid : function(rule) {
		var target = _micro.getFirstByNameOrId(rule[0]);
		if (!target) {
			target = _micro.getFirstByNameOrId("LI-fieldset-" + rule[0]);
		}
		var source = _micro.getFirstByName(rule[1]);
		var requiredVals = rule[2];
		var op = rule[3];
		var el = this.get("LI-fieldset-" + source.name);
		var srcVisible = this.ignoreQRulesIfSourceOfRuleHidden ? el ? !el.classList.contains("LI-hide") : true : true;
		if (target && source && srcVisible) {
			var vals = this.getInputVals(source);
			if (!vals && !requiredVals) {
				return true;
			}
			if (op == '==') {
				for (var i = 0; i < vals.length; i++) {
					if (this.isObjectInArray(vals[i], requiredVals)) {
						return true;
					}
				}
			} else if (op == '!=') {
				if (vals.length == 0 || (vals.length == 1 && vals[0] == '')) {
					return false;
				}
				for (var j = 0; j < vals.length; j++) {
					if (this.isObjectInArray(vals[j], requiredVals)) {
						return false;
					}
				}
				return true;
			} else if (op == '<') {
				if (vals && vals.length == 1 && requiredVals.length == 1 && !isNaN(vals[0]) && vals[0] <= requiredVals[0]) {
					return true;
				}
			} else if (op == '>') {
				if (vals && vals.length == 1 && requiredVals.length == 1 && !isNaN(vals[0]) && vals[0] >= requiredVals[0]) {
					return true;
				}
			} else if (op == 'NULL') {
				if (!vals || vals.length == 0 || vals[0] == '') {
					return true;
				}
			} else if (op == '!NULL') {
				if (vals && vals.length > 0 && vals[0] != '') {
					return true;
				}
			}
		}
		return false;
	},
	popImage : function(id, src, x, y) {
		var img = document.createElement('img');
		img.style.left = x + "px";
		img.style.top = y + "px";
		img.style.zIndex = 1000;
		img.style.position = 'absolute';
		img.src = src;
		img.id = id;
		return img;
	},
	execScripts : function(obj) {
		if (obj) {
			var arr = obj.getElementsByTagName('script');
			for (var n = 0; n < arr.length; n++) {
				if (arr[n].src) {
					this.script(arr[n].src, false);
				} else {
					this.inlineScript(arr[n].innerHTML);
				}
			}
		}
	},
	script : function(src, async, onload, onerror) {
		var tk = document.createElement('script');
		tk.type = 'text/javascript';
		if (async)
			tk.async = true;
		if (onerror)
			tk.onerror = onerror;
		if (onload) {
			tk.onload = onload;
			if (typeof document.attachEvent == "object") {
				tk.onreadystatechange = function() {
					if (this.readyState == 'loaded' || this.readyState == 'complete') {
						onload();
						tk.onreadystatechange = null;
					}
				};
			}
		}
		tk.src = src;
		var s = document.getElementsByTagName('head')[0];
		s.appendChild(tk);
	},
	scriptXhr : function(src, async, fd, withProgressUpdates, inputName) {
		var xhr = new XMLHttpRequest();
		xhr.open("POST", src, async ? async : true);

		xhr.onload = function() {
			var s = document.createElement('script');
			s.type = 'text/javascript';
			if (async)
				s.async = true;
			s.innerHTML = xhr.responseText;
			var d = document.getElementsByTagName('head')[0];
			d.appendChild(s);
		};
		if (withProgressUpdates) {
			var self = this;
			xhr.upload.addEventListener("progress", function(e) {
				if (e.lengthComputable) {
					var perc = Math.round((e.loaded * 100) / e.total);
					if (inputName) {
						var bar = self.get("LI-upload-progress-bar-" + inputName);
						var percView = self.get("LI-upload-progress-prc-" + inputName);
						if (bar && percView) {
							bar.style.width = perc + '%';
							percView.innerHTML = perc + '%';
						}
					}
				}
			}, false);
		}

		this.fileUploadInProgress = true;
		this.fileInputBeingUploaded = inputName;
		xhr.send(fd);
	},
	inlineScript : function(src) {
		if (src) {
			var tk = document.createElement('script');
			tk.type = 'text/javascript';
			var txt = document.createTextNode(src);
			tk.appendChild(txt);
			var s = document.getElementsByTagName('head')[0];
			s.appendChild(tk);
		}
	},
    css : function (css) {
        var style = document.createElement('style');
        style.textContent = css;
        document.head.appendChild(style);
    },
	html : function(html) {
		if (typeof this.im.root == 'string') {
			this.im.root = _micro.get(this.im.root);
		}
		if (!this.im.root) {
			this.im.root = document.body;
		}
		this.im.root.innerHTML = html;
	},
	head : function(str) {
		if (typeof str === 'string') {
			var d = document.createElement('div');
			d.innerHTML = str;
			var h = document.getElementsByTagName("head")[0];
			for (var i = 0; i < d.children.length; i++) {
				try {
					var e = d.children[i];
					if (e instanceof Element || e instanceof HTMLDocument) {
						if (e.tagName.toLowerCase() === 'script') {
							this.inlineScript(e.innerHTML);
						} else {
							var c = e.cloneNode(true);
							h.appendChild(c);
						}
					}
				} catch(e) {
					if (console) console.log("error occurred while attempting to add to head");
				}
			}
		}
	},
	callbackLayout : function(resp) {
		this.head(resp.head);
		this.css(resp.css);
		/** @namespace resp.library */
		for (var n = 0; n < resp.library.length; n++) {
			this.script(resp.library[n], true);
		}
		this.html(resp.html);
		this.execScripts(this.im.root);
		this.inlineScript(resp.js);
        if (this.consentObserved === true) {
            this.consumeExternalConsentState();
            this.requestConsentState();
        }
		this.title = resp.title;
		this.token = resp.token;
		this.country = resp.country;
		this.ma = resp.adId;
		this.ml = resp.layoutId;
		this.initForm();
		this.urls = resp.tags;
		this.track();
		this.log("callbackLayout: content loaded");
	},
	appendParams : function(url) {
		if (typeof url === 'string') {
			var joiner = url.indexOf('?') < 0 ? '?' : '&';
			if (url.indexOf("_muu") < 0 && this.muu) {
				url += joiner + "_muu=" + this.muu;
				joiner = '&';
			}
			if (url.indexOf("_mp") < 0 && this.mp) {
				url += joiner + "_mp=" + this.mp;
				joiner = '&';
			}
			if (url.indexOf("_mba") < 0 && this.fromAd) {
				url += joiner + "_mba=" + this.fromAd;
				joiner = '&';
			}
			if (url.indexOf("_ms") < 0 && this.ms) {
				url += joiner + "_ms=" + this.ms;
				joiner = '&';
			}
			if (url.indexOf("_mpl") < 0 && this.mpl) {
				url += joiner + "_mpl=" + this.mpl;
				joiner = '&';
			}
			if (url.indexOf("_msai") < 0 && this.msai) {
				url += joiner + "_msai=" + this.msai;
				joiner = '&';
			}
			if (url.indexOf("_msd") < 0 && this.msd) {
				url += joiner + "_msd=" + this.msd;
			}
		}
		return url;
	},
	clicker : function(obj, e) {
		if (obj && obj.href) {
			e.preventDefault();
			this.redirectUrl = this.appendParams(obj.href);
			this.redirectUrl = this.appendUTMTags(this.redirectUrl);
			this.redirect();
		}
		return false;
	},
	clickerNewTab : function(obj, e) {
		if (obj && obj.href) {
			obj.href = this.appendParams(obj.href);
			obj.href = this.appendUTMTags(obj.href);
		}
	},
	isHtmlCollection : function(obj) {
		if (!obj)
			return false;
		if (typeof HTMLCollection !== "undefined" && obj instanceof HTMLCollection)
			return true;
		return Object.prototype.toString.call(obj) === "[object HTMLCollection]";
	},
	addParamsToHref : function(obj) {
		if (obj) {
			if (this.isHtmlCollection(obj))
				obj = Array.from(obj);
			if (!Array.isArray(obj))
				obj = new Array(obj);
			for (var i = 0; i < obj.length; i++) {
				if (obj[i].href) {
					obj[i].href = this.appendParams(obj[i].href);
					obj[i].href = this.appendUTMTags(obj[i].href);
				}
			}
		}
	},
	initResize : function(elm) {
		var tags = this.getElementsByTagNames(["img"], elm);
		var button = this.get('LI-submit');
		if (button && button.type && button.type == 'image') {
			tags.push(button);
		}
		for (var j = 0; j < tags.length; j++) {
			if (!tags[j].complete) {
				this.eventPush(tags[j], 'load', this.closure(this, this.resize, tags[j]));
			}
		}
		try {
			document.fonts.ready.then(function() {
				_micro.resize();
			});
		} catch(e) {}
	},
	getContent : function() {
		this.script("//" + this.host + "/m/?jsonp=_micro.callbackLayout&_ma=" + this.ma + "&_ml=" + this.ml + "&layout_type=" + this.mlt + "&_ms=" + this.ms + "&_msref=" + this.msref + "&_msname=" + this.msname + (this.fromAd ? "&ba=" + this.fromAd : "") + (this.mlead ? "&_mlead=" + this.mlead : "") + (this.muu ? "&_muu=" + this.muu : "") + (this.isPreview() ? "&_mpreview=1" : ""), true);
	},
	getWindowWidth : function() {
		return this.win.innerWidth || this.win.document.body.clientWidth;
	},
	getWindowHeight : function() {
		return this.win.innerHeight || this.win.document.body.clientHeight;
	},
	lightBox : function(obj, maxWidth, maxHeight, createObjFromStr) {
		document.body.style.overflow = 'hidden';
		if (this.isIOS) {
			try {
				document.body.style.touchAction = 'none';
			} catch(e) {}
		}
		var content = document.createElement('div');
		content.id = 'mag-lightbox-content-wrp';
		content.style.opacity = 0;
		content.style.width = '100%';
		content.style.height = '100%';
		content.style.position = 'fixed';
		content.style.overflow = 'hidden';
		try {
			content.style.boxSizing = "border-box";
			// content.style.WebkitOverflowScrolling = 'touch';
		} catch (e) {
		}
		content.style.background = '-moz-linear-gradient(bottom, rgba(255, 255, 255, 0.66) 0%, rgba(0, 0, 0, 0.66) 100%)'; /* FF3.6+ */
		content.style.background = '-webkit-gradient(linear, left bottom, left top, color-stop(0%, rgba(255, 255, 255, 0.66)), color-stop(100%, rgba(0, 0, 0, 0.66)))'; /* Chrome, Safari 4+ */
		content.style.background = '-webkit-linear-gradient(bottom, rgba(255, 255, 255, 0.66) 0%, rgba(0, 0, 0, 0.66) 100%)'; /* Chrome 10+, Safari5.1+ */
		content.style.background = '-o-linear-gradient(bottom, rgba(255, 255, 255, 0.66) 0%, rgba(0, 0, 0, 0.66) 100%)'; /* Opera 11.10+ */
		content.style.background = '-ms-linear-gradient(bottom, rgba(255, 255, 255, 0.66) 0%, rgba(0, 0, 0, 0.66) 100%)'; /* IE10+ */
		content.style.background = 'linear-gradient(to top, rgba(255, 255, 255, 0.66) 0%, rgba(0, 0, 0, 0.66) 100%)'; /* W3C */
		content.style.top = 0;
		content.style.left = 0;
		content.style.padding = '12px';
		content.style.verticalAlign = 'middle';
		content.style.zIndex = "2147483645";
		document.body.appendChild(content);
		this.lightBoxNode = content;

		var position = document.createElement('div');
		position.id = 'mag-lightbox-pos';
		position.style.width = '100%';
		position.style.width = 'fit-content';

		if (maxWidth === 'none') {
			position.style.maxWidth = 'none';
		} else {
			maxWidth = parseInt(maxWidth, 10);
			if (!isNaN(maxWidth) && maxWidth > 0) {
				position.style.maxWidth = maxWidth + 'px';
			} else {
				position.style.maxWidth = '600px';
			}
		}

		position.style.height = 'auto';
		position.style.position = 'relative';
		position.style.margin = '0 auto';
		position.display = 'block';
		content.appendChild(position);

		var closeWr = document.createElement('div');
		closeWr.id = 'mag-lightbox-close-btn-wrp';
		closeWr.style.position = 'absolute';
		closeWr.style.width = '33px';
		closeWr.style.maxWidth = '33px';
		closeWr.style.height = '33px';
		closeWr.style.top = '-17px';
		closeWr.style.right = '-17px';
		closeWr.style.overflow = 'hidden';
		closeWr.style.zIndex = "2147483646";

		var close = document.createElement("button");
        close.id = "mag-lightbox-close-svg-btn";
        close.className = "LI-mag-lightbox-close-svg-btn";
		close.style.display = 'block';
		close.style.position = 'relative';
        close.type = "button";
        close.title = "Close";
        close.setAttribute("aria-label", "Close");
        close.style.top = "0";
        close.style.right = "0";
        close.style.width = "33px";
        close.style.height = "33px";
        close.style.padding = "0";
        close.style.border = "0";
        close.style.background = "transparent";
        close.style.lineHeight = "0";
        close.style.position = "absolute";
        close.style.cursor = "pointer";
        close.style.overflow = "hidden";
        close.style.zIndex = "2147483647";
        close.onclick = this.closure(this, this.closeLightBox);
        close.innerHTML =
            '<svg class="LI-mag-lightbox-close-icon" ' +
            'viewBox="0 0 300 300" ' +
            'xmlns="http://www.w3.org/2000/svg" ' +
            'aria-hidden="true" ' +
            'focusable="false">' +
            // Top-right to bottom-left
            '<path d="M228 74 L72 230" ' +
            'style="fill:none;stroke:#000;stroke-width:6.66;' +
            'stroke-linecap:round"/>' +
            '<path d="M237.42 74 L81.42 230" ' +
            'style="fill:none;stroke:#fff;stroke-width:6.66;' +
            'stroke-linecap:round"/>' +
            // Top-left to bottom-right: on top of the top-right to bottom-left
            '<path d="M72 74 L228 230" ' +
            'style="fill:none;stroke:#000;stroke-width:6.66;' +
            'stroke-linecap:round"/>' +
            '<path d="M81.42 74 L237.42 230" ' +
            'style="fill:none;stroke:#fff;stroke-width:6.66;' +
            'stroke-linecap:round"/>' +
            '</svg>';

		closeWr.appendChild(close);
		position.appendChild(closeWr);

		var framewrap = document.createElement('div');
		framewrap.style.cssText = 'background-color:#FFFFFF; box-sizing: border-box; -webkit-box-shadow:  0px 0px 50px 0px rgba(0,0,0,0.5); box-shadow:  0px 0px 50px 0px rgba(0,0,0,0.5);-moz-box-shadow: 0px 0px 50px 0px rgba(0,0,0,0.5)';
		framewrap.style.width = '100%';
		framewrap.style.height = '100%';

		var adjustedWinHeight = this.getWindowHeight() - 25;
		if (maxHeight === 'none') {
			maxHeight = adjustedWinHeight;
		} else {
			maxHeight = parseInt(maxHeight, 10);
			if (isNaN(maxHeight) || maxHeight <= 20) maxHeight = 600;
			if (maxHeight > adjustedWinHeight) maxHeight = adjustedWinHeight;
		}
		framewrap.style.maxHeight = maxHeight + 'px';
		framewrap.id = 'mag-lightbox-wrp';
		framewrap.style.border = '5px solid #FFFFFF';
		framewrap.style.overflowY = 'scroll';
		try {
			framewrap.style.boxSizing = "border-box";
			framewrap.style.WebkitOverflowScrolling = 'touch';
		} catch (e) {
		}
		var f = function(e) {
			if (this.draggableImage !== null && e.target.id === framewrap.id) {
				this.stopDragging();
			}
		};
		this.eventPush(framewrap, this.dragEventMove, this.closure(this, f));
		position.appendChild(framewrap);

		if (typeof obj === "object" || createObjFromStr === true) {
			if (typeof obj === 'string') {
				var elm = document.createElement('div');
				elm.innerHTML = obj;
				obj = elm;
			}
			framewrap.appendChild(obj);
			this.centreLightBox(position);
			this.fadeIn(this.lightBoxNode, 200);
		} else if (typeof obj == "string" || obj.indexOf("http") == 0) {
			var frame = document.createElement('iframe');
			frame.style.boxSizing = "border-box";
			frame.style.verticalAlign = "top";
			frame.style.border = 'none';
			frame.marginwidth = frame.marginheight = frame.frameborder = 0;
			frame.style.width = '100%';
			frame.style.height = '100%';
			frame.src = obj;
			frame.onload = this.closure(this, this.fadeIn, this.lightBoxNode, 200);
			framewrap.appendChild(frame);
			this.centreLightBox(position);
		} else {
			var frame = document.createElement('div');
			frame.innerHTML = obj;
			framewrap.appendChild(frame);
			this.centreLightBox(position);
			this.fadeIn(this.lightBoxNode, 200);
		}
	},
	openExtraInfoLightbox : function(obj) {
		if (obj) {
			var inf = obj.getAttribute('data-extrainfo');
			if (typeof inf === 'string') {
				var d = document.createElement('div');
				try {
					d.innerHTML = decodeURIComponent(inf);
				} catch (e) {
					d.innerHTML = '&nbsp;';
				}
				var w = obj.getAttribute('data-maxwidth');
				var h = obj.getAttribute('data-maxheight');

				this.lightboxResizeHandler = this.closure(this, this.reopenLightbox, "extrainfo");
				this.eventPush(this.win, 'resize', this.lightboxResizeHandler);
				this.lightboxObject = obj;

				this.lightBox(d, w, h);
			}
		}
	},
	isTouch : function() {
		return 'ontouchstart' in document.documentElement;
	},
	draggableImage : null,
	dragEventStart : '',
	dragEventMove : '',
	dragEventEnd : '',
	draggableImageX : '',
	draggableImageY : '',
	startDragging : function(e, img) {
		e = e || window.event;
		var x = this.isTouch() ? e.changedTouches[0].clientX : e.clientX;
		var y = this.isTouch() ? e.changedTouches[0].clientY : e.clientY;
		this.draggableImage = img;
		this.draggableImageX = x - this.draggableImage.offsetLeft;
		this.draggableImageY = y - this.draggableImage.offsetTop;
	},
	setPositionOnDrag : function(e) {
		var x = this.isTouch() ? e.changedTouches[0].clientX : e.clientX;
		var y = this.isTouch() ? e.changedTouches[0].clientY : e.clientY;
		if (this.draggableImage !== null) {
			this.draggableImage.style.left = (x - this.draggableImageX) + 'px';
			this.draggableImage.style.top = (y - this.draggableImageY) + 'px';
		}
	},
	stopDragging : function() {
		this.draggableImage = null;
	},
	zoom : function(img, factor, widthPriority) {
		if (typeof img === 'object' && img !== null) {

			var offsetLeftBase = img.parentElement.getBoundingClientRect().width / 2;
			var offsetTopBase = img.parentElement.getBoundingClientRect().height / 2;

			if (factor === -1) {
				if (widthPriority === true) {
					img.style.width = '100%';
					img.style.height = 'auto';
				} else {
					img.style.width = 'auto';
					img.style.height = '100%';
				}
				img.style.left = offsetLeftBase + 'px';
				img.style.top = offsetTopBase + 'px';
				return;
			}

			var offsetLeftDelta = img.offsetLeft - offsetLeftBase;
			var offsetTopDelta = img.offsetTop - offsetTopBase;

			img.style.top = (offsetTopBase + offsetTopDelta * factor) + 'px';
			img.style.left = (offsetLeftBase + offsetLeftDelta * factor) + 'px';
			if (widthPriority === true) {
				var width = img.getBoundingClientRect().width;
				img.style.width = (width * factor) + 'px';
				img.style.height = 'auto';
			} else {
				var height = img.getBoundingClientRect().height;
				img.style.width = 'auto';
				img.style.height = (height * factor) + 'px';
			}
		}
	},
	openImageLightbox : function(obj) {
		if (obj) {
			this.lightboxResizeHandler = this.closure(this, this.reopenLightbox, "image");
			this.eventPush(this.win, 'resize', this.lightboxResizeHandler);
			this.lightboxObject = obj;

			var d = document.createElement('div');
			var formKey = obj.getAttribute('data-formkey');
			d.id = "LI-img-lightbox-cont-" + formKey;
			d.className = "LI-img-lightbox-cont";
			var url = obj.getAttribute('src');
			var img = document.createElement('img');
			img.id = obj.id + "-draggable";
			img.src = url;
			img.className = "LI-img-draggable";

			img.setAttribute("oncontextmenu", "return false");
			img.setAttribute("ondragstart", "return false");

			var maxWidth = obj.getAttribute('data-maxwidth');
			if (maxWidth !== 'none') maxWidth = parseInt(maxWidth, 10);
			var winWidth = this.getWindowWidth();
			var winHeight = this.getWindowHeight();
			var imgRect = obj.getBoundingClientRect();
			var winAspectRatio = winHeight / winWidth;
			var imgAspectRatio = imgRect.height / imgRect.width;
			var widthPriority = true;
			var minWidth;
			var minHeight;

			if (isNaN(maxWidth) && (winWidth < 500 || winHeight < 400)) {
				minWidth = winWidth - 40;
				minHeight = winHeight - 40;
				maxWidth = 'none';
				if (imgAspectRatio > winAspectRatio) {
					img.style.width = 'auto';
					img.style.height = minHeight + 'px';
					widthPriority = false;
				}
			} else {
				if (isNaN(maxWidth)) maxWidth = 1200;
				minWidth = isNaN(maxWidth) ? winWidth - 40 : maxWidth > winWidth - 40 ? winWidth - 40 : maxWidth - 10;
				minHeight = minWidth * imgAspectRatio;
				if (imgAspectRatio > winAspectRatio && minHeight > winHeight - 40) {
					minHeight = winHeight - 40;
					minWidth = minHeight / imgAspectRatio;
					img.style.width = 'auto';
					img.style.height = minHeight + 'px';
					widthPriority = false;
				}
			}

			d.style.minWidth = (minWidth > 320 ? minWidth : 280) + 'px';
			d.style.minHeight = minHeight + 'px';

			var lv = document.createElement('div');
			lv.innerHtml = "&nbsp;";
			lv.style.position = 'absolute';
			lv.style.width = '1px';
			lv.style.top = 0;
			lv.style.left = 0;
			lv.style.height = '100%';
			lv.style.background = '#ff0000';
			lv.style.marginLeft = '50%';

			var lh = document.createElement('div');
			lh.innerHtml = "&nbsp;";
			lh.style.position = 'absolute';
			lh.style.height = '1px';
			lh.style.top = 0;
			lh.style.right = 0;
			lh.style.bottom = 0;
			lh.style.left = 0;
			lh.style.margin = 'auto';
			lh.style.width = '100%';
			lh.style.background = '#ff0000';

			var start = function(e) {
				this.startDragging(e, img);
			};
			var move = function(e) {
				this.setPositionOnDrag(e);
			};
			this.eventPush(img, this.dragEventStart, this.closure(this, start));
			this.eventPush(d, this.dragEventMove, this.closure(this, move));
			this.eventPush(d, this.dragEventEnd, this.closure(this, this.stopDragging));

			var btnInnerWrp = document.createElement('div');
			btnInnerWrp.id = "LI-img-lightbox-btn-inner-wrp";
			btnInnerWrp.className = "LI-img-lightbox-btn-inner-wrp";

			var btnOuterWrp = document.createElement('div');
			btnOuterWrp.id = "LI-img-lightbox-btn-outer-wrp";
			btnOuterWrp.className = "LI-img-lightbox-btn-outer-wrp";

			var zoomIn = document.createElement('button');
			var zoomOut = document.createElement('button');
			var reset = document.createElement('button');

			zoomIn.type = "button";
			zoomOut.type = "button";
			reset.type = "button";

			zoomIn.value = "+";
			zoomOut.value = "-";
			reset.value = "×";

			zoomIn.id = "LI-lghtbx-img-btn-zoom-in";
			zoomOut.id = "LI-lghtbx-img-btn-zoom-out";
			reset.id = "LI-lghtbx-img-btn-reset";

			zoomIn.className = "LI-lghtbx-img-btn";
			zoomOut.className = "LI-lghtbx-img-btn";
			reset.className = "LI-lghtbx-img-btn";

			zoomIn.innerHTML = "<svg version='1.1' id='LI-lghtbx-btn-svg-zoom-in' classname='LI-lghtbx-btn-svg' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='33px' height='33px' viewBox='0 0 40 40' style='transform:translate(-1px,2px);' xml:space='preserve'><g><path d='M35.829,32.045l-6.833-6.833c-0.513-0.513-1.167-0.788-1.836-0.853c2.06-2.567,3.298-5.819,3.298-9.359 c0-8.271-6.729-15-15-15c-8.271,0-15,6.729-15,15c0,8.271,6.729,15,15,15c3.121,0,6.021-0.96,8.424-2.598 c0.018,0.744,0.305,1.482,0.872,2.052l6.833,6.833c0.585,0.586,1.354,0.879,2.121,0.879s1.536-0.293,2.121-0.879 C37.001,35.116,37.001,33.217,35.829,32.045z M15.458,25c-5.514,0-10-4.484-10-10c0-5.514,4.486-10,10-10c5.514,0,10,4.486,10,10 C25.458,20.516,20.972,25,15.458,25z M22.334,15c0,1.104-0.896,2-2,2h-2.75v2.75c0,1.104-0.896,2-2,2s-2-0.896-2-2V17h-2.75 c-1.104,0-2-0.896-2-2s0.896-2,2-2h2.75v-2.75c0-1.104,0.896-2,2-2s2,0.896,2,2V13h2.75C21.438,13,22.334,13.895,22.334,15z'></g></svg>";
			zoomOut.innerHTML = "<svg version='1.1' id='LI-lghtbx-btn-svg-zoom-out' classname='LI-lghtbx-btn-svg' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='33px' height='33px' viewBox='0 0 40 40' style='transform:translate(-1px,2px);' xml:space='preserve'><g><path d='M35.829,32.045l-6.833-6.833c-0.513-0.513-1.167-0.788-1.836-0.853c2.06-2.567,3.298-5.819,3.298-9.359 c0-8.271-6.729-15-15-15c-8.271,0-15,6.729-15,15c0,8.271,6.729,15,15,15c3.121,0,6.021-0.96,8.424-2.598 c0.018,0.744,0.305,1.482,0.872,2.052l6.833,6.833c0.585,0.586,1.354,0.879,2.121,0.879s1.536-0.293,2.121-0.879 C37.001,35.116,37.001,33.217,35.829,32.045z M15.458,25c-5.514,0-10-4.484-10-10c0-5.514,4.486-10,10-10c5.514,0,10,4.486,10,10 C25.458,20.516,20.972,25,15.458,25z M22.334,15c0,1.104-0.896,2-2,2h-9.5c-1.104,0-2-0.896-2-2s0.896-2,2-2h9.5 C21.438,13,22.334,13.895,22.334,15z'></g></svg>";
			reset.innerHTML = "<svg version='1.1' id='LI-lghtbx-btn-svg-reset' classname='LI-lghtbx-btn-svg' xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' width='33px' height='33px' viewBox='0 0 44 44' style='transform:translate(-1px,3px);' xml:space='preserve'><g><path d='M40.5,20.25c0,9.374-7.625,17-17,17c-1.656,0-3-1.343-3-3s1.344-3,3-3c6.064,0,11-4.936,11-11c0-6.065-4.936-11-11-11 c-5.756,0-10.486,4.447-10.953,10.086l1.832-1.832c1.171-1.172,3.071-1.172,4.242,0c1.172,1.171,1.172,3.071,0,4.242l-6.75,6.75 c-0.563,0.562-1.326,0.879-2.121,0.879c-0.796,0-1.559-0.316-2.121-0.879l-6.75-6.75c-1.172-1.172-1.172-3.071,0-4.242 c1.172-1.172,3.071-1.172,4.243,0l1.444,1.444c0.669-8.766,8-15.698,16.934-15.698C32.875,3.25,40.5,10.876,40.5,20.25z'></g></svg>";

			var zoomInFactor = obj.getAttribute('data-zoominfactor');
			zoomInFactor = parseFloat(zoomInFactor);
			if (isNaN(zoomInFactor)) zoomInFactor = 1.4;

			this.eventPush(zoomIn, "click", this.closure(this, this.zoom, img, zoomInFactor, widthPriority));
			this.eventPush(img, "dblclick", this.closure(this, this.zoom, img, zoomInFactor, widthPriority));
			this.eventPush(zoomOut, "click", this.closure(this, this.zoom, img, 1 / zoomInFactor, widthPriority));
			this.eventPush(reset, "click", this.closure(this, this.zoom, img, -1, widthPriority));

			btnInnerWrp.appendChild(zoomIn);
			btnInnerWrp.appendChild(zoomOut);
			btnInnerWrp.appendChild(reset);
			btnOuterWrp.appendChild(btnInnerWrp);

			d.appendChild(img);
			d.appendChild(btnOuterWrp);
			//d.appendChild(lv);
			//d.appendChild(lh);

			this.lightBox(d, maxWidth, 'none');
		}
	},
	centreLightBox : function(elm) {
		if (this.getWindowHeight() > elm.clientHeight) {
			elm.style.marginTop = (this.getWindowHeight() - elm.clientHeight) / 2 + 'px';
		} else {
			elm.style.marginTop = 0;
		}
		this.log("content dimensions: " + elm.clientWidth + " x " + elm.clientHeight);
		this.log("window dimensions: " + this.getWindowWidth() + " x " + this.getWindowHeight());
	},
	closeLightBox : function() {
		try {
			this.eventRemove(this.win, 'resize', this.lightboxResizeHandler);
		} catch(e) {}

		document.body.style.overflow = 'visible';
		if (this.isIOS) {
			try {
				document.body.style.touchAction = 'initial';
			} catch(e) {}
		}
		this.fadeOut(this.lightBoxNode, 150, this.closure(this, this.rm, this.lightBoxNode));
	},
	fadeIn : function(obj, time, callback, doShow) {
		if (typeof obj !== 'undefined' && obj) {
			var fps = 60;
			var frames = fps * time / 1000;
			var frequency = 1000 / fps;
			this.setOpacity(obj, 0);
			if (doShow) this.show(obj);
			this.animateMe(obj, frequency, 1, frames, 'in', callback);
			try {
				this.postFadeIn();
			} catch(e) {}
		}
	},
	fadeOut : function(obj, time, callback, doHide) {
		if (typeof obj !== 'undefined' && obj) {
			var fps = 60;
			var frames = fps * time / 1000;
			var frequency = 1000 / fps;
			this.animateMe(obj, frequency, 1, frames, 'out', function() { if (doHide) _micro.hide(obj); if (callback instanceof Function) callback(); });
		}
	},
	setOpacity : function(obj, val) {
		var objs;
		if (!(obj instanceof Array)) {
			objs = [obj];
		} else {
			objs = obj;
		}
		for (var i = 0; i < objs.length; i++) {
			objs[i].style.opacity = val;
		}
	},
	animateMe : function(obj, frequency, frame, limit, direction, callback) {
		var f = frame;
		_micro.setOpacity(obj, (1 + ((direction == 'in' ? -1 : 1) * Math.cos(f / limit * Math.PI))) / 2);
		if (frame < limit) {
			f++;
			setTimeout(function() {
				_micro.animateMe(obj, frequency, f, limit, direction, callback)
			}, frequency);
		} else {
			if (callback instanceof Function) {
				callback();
			}
			this.resize();
		}
	},
	resize : function(elm) {
		if (this.mlt == 'overlay') {
			setTimeout(function() {
				window.parent.postMessage("_mresize", "*");
			}, 15);
            if (elm) {
                this.log("resize: event from " + elm);
            } else {
                this.log("resize");
            }
		}
	},
	formFailedEvent : function() {
		this.layoutEvent(18);
	},
	submitEvent : function() {
		this.layoutEvent(14);
	},
	addressEvent : function() {
		this.layoutEvent(2);
	},
	fieldEvent : function() {
		this.layoutEvent(12);
	},
	countryVerifyTelephone : function(name) {
		var tel = this.get("LI-field-telephone_number");
		var s = this.getCountryStatus();
		if (s.visibleCount === 1 && name.indexOf("telephone_number") === -1) {
			this.countryForTel = this.country;
			for (var i = 0; i < s.countries.length; i++) {
				if (s.countries[i].name && s.countries[i].name != name)
					this.setSelectValue(s.countries[i].id, this.country);
			}
		}
		if (tel && tel.value) {
			if (s.visibleCount === 1 || name.indexOf("telephone_number") >= 0) {
				this.countryForTel = s.telCountry.value;
				tel.defaultValue = '';
				this.validate(tel, false, false, true);
			}
		}
	},
	layoutEvent : function(event) {
		if (this.eventActivated) {
			(new Image()).src = '//' + this.host + '/li/event?ad=' + this.ma + '&site=' + this.ms + '&_mpl=' + this.mpl + '&_mp=' + this.mp + '&_muu=' + this.muu + '&layoutType=' + this.mlt + '&layout=' + this.ml + '&eventType=' + event + '&img=1&referer=' + encodeURIComponent(this.page);
		}
	},
	validationCallback : function(resp) {
		this.pendingValidation--;
		this.log('validationCallback: ' + resp.id + ' --> ' + resp.valid);
		clearTimeout(this.submitTimer);
		if (resp.telephone) {
			this.verifyTelephonePending = false;
			this.addKeyValueToObj(this.verifyTelephoneResps, this.getTelephoneCountryKey(resp.telephone, resp.countryCode), resp);
			if (resp.countryCode && resp.valid != true) {
				this.selectCountry(true);
			}
		}
		if (resp.valid == true) {
			var obj = this.get(resp.id);
			if (obj) obj.defaultValue = obj.value;
			this.removeError(obj);
			if (this.submitPending && this.pendingValidation <= 0) {
				this.log('validationCallback submit from ' + resp.id);
				if (typeof this.submitCallback === 'function')
					this.submitCallback();
			}
			if (obj && obj.className.indexOf("auto_next_page") >= 0 && _micro.pageIndex + 1 < _micro.pages.length) {
				this.log("validationCallback: call validateAll");
				if (this.validateAll(true)) {
					this.log("validationCallback: call nextPage(true)");
					this.nextPage(true);
				}
			}
		} else {
			var obj = this.get(resp.id);
			if (obj) this.displayError(obj);
			this.setSubmitPending(false);
		}
	},
	logTimeElapsedNow : function(msg) {
		var time = new Date().getTime() - this.dclTime;
		if (console) console.log(msg ? (time + " " + msg) : time);
	},
	verifyEmail : function(obj) {
		if (obj && obj.value != '' && obj.value != obj.defaultValue) {
			this.pendingValidation++;
			this.log('verifyEmail...');
			this.script("//" + this.host + "/email_check?jsonp=_micro.validationCallback&id=" + encodeURIComponent(obj.id) + "&email=" + encodeURIComponent(obj.value), true);
			return false;
		}
		return true;
	},
	verifyTelephone : function(obj, gbgCheck) {
		if (obj && obj.value != '' && obj.value != obj.defaultValue) {
			this.pendingValidation++;
			if (gbgCheck === true) {
				this.log('verifyTelephone[with gbgCheck]...');
				var f = function() {
					this.script("//" + this.host + "/telephone_verification?jsonp=_micro.validationCallback&id=" + encodeURIComponent(obj.id)
						+ "&telephone=" + encodeURIComponent(obj.value) + "&country_code=" + encodeURIComponent(this.countryForTel !== null ? this.countryForTel : this.country)
						+ (this.telephoneQuestionId && this.telephoneQuestionId > 0 ? "&telephone_question_id=" + this.telephoneQuestionId : "")
						+ "&layout_id=" + this.ml + "&layout_type=" + this.mlt + (this.mlead ? "&lead_id=" + this.mlead : "") + "&ad_id=" + this.ma, true);
				};
				setTimeout(this.closure(this, f), 5);
			} else {
				this.log('verifyTelephone[no gbgCheck]...');
				var f2 = function() {
					this.script("//" + this.host + "/telephone_check?jsonp=_micro.validationCallback&id=" + encodeURIComponent(obj.id)
						+ "&telephone=" + encodeURIComponent(obj.value) + "&country=" + encodeURIComponent(this.countryForTel !== null ? this.countryForTel : this.country) + "&_muu=" + this.muu
						+ (this.telephoneQuestionId && this.telephoneQuestionId > 0 ? "&telephone_question_id=" + this.telephoneQuestionId : "")
						+ "&ad_id=" + this.ma, true);
				};
				setTimeout(this.closure(this, f2), 5);
			}
			return false;
		}
		return true;
	},
	trim : function(input, len) {
		if (input && input.length > len) {
			return input.substr(0, len) + '...';
		}
		return input;
	},
	lookupAddress : function() {
		var a = this.get('LI-field-address1');
		var p = this.get('LI-field-postcode');
		var b = this.get('LI-paf-lookup');
		var c = this.get('LI-field-country');
		if (this.validate(a) && this.validate(p)) {
			b.disabled = true;
			b.className += ' LI-loading';
			a.disabled = true;
			p.disabled = true;
			if (!c) {
				c = this.country;
			} else {
				c.disabled = true;
				c = c.value;
			}
			this.script("//" + this.host + "/address-lookup?jsonp=_micro.callbackAddress&t=" + encodeURIComponent(this.token) + "&a1=" + encodeURIComponent(a.value) + "&p="
				+ encodeURIComponent(p.value) + "&c=" + encodeURIComponent(c), true);
		} else {
			this.validate(b);
		}
		this.addressEvent();
	},
	clearSelect : function(obj) {
		if (obj && obj.options) {
			for (var j = obj.options.length - 1; j >= 0; j--) {
				obj.remove(j);
			}
		}
	},
	callbackAddress : function(resp) {
		var paf = this.get('LI-field-paf');
		this.clearSelect(paf);
		if (resp && resp.result && resp.result.length >= 1) {
			for (var i = 0; i < resp.result.length; i++) {
				var op = document.createElement('option');
				var _adr = this.trim(resp.result[i].address1 + ', ' + (resp.result[i].address2 != '' ? resp.result[i].address2 + ', ' : '') + resp.result[i].town, 50);
				op.innerHTML = (resp.result.length > 1 ? this.trim(_adr, 28) : _adr) + ' ' + resp.result[i].postcode;
				op.value = resp.result[i].key;
				op.setAttribute('data-morechars', _adr + ' ' + resp.result[i].postcode);
				paf.appendChild(op);
			}
			if (resp.result.length == 1) {
				paf.selectedIndex = 0;
				this.hide('LI-paf-select');
				this.selectAddress();
			} else {
				this.eventPush(paf, 'change', this.closure(this, this.selectAddress));
				this.show('LI-paf-select');
			}
			this.hide('LI-paf-input');
		} else {
			this.showAddressLookup();
			this.validate(this.get('LI-paf-lookup'));
		}
	},
	showAddressLookup : function(event) {
		if (event) {
			this.stopEvent(event);
		}
		this.clearSelect(this.get('LI-field-paf'));
		var a = this.get('LI-field-address1');
		var p = this.get('LI-field-postcode');
		var b = this.get('LI-paf-lookup');
		var c = this.get('LI-field-country');
		a.disabled = false;
		p.disabled = false;
		b.disabled = false;
		if (c) {
			c.disabled = false;
		}
		this.show('LI-paf-input');
		this.hide('LI-paf-select');
		this.hide('LI-paf-display');
	},
	selectAddress : function() {
		var paf = this.get('LI-field-paf');
		this.hide('LI-paf-input');
		this.get('LI-paf-display-content').innerHTML = paf.options[paf.selectedIndex].getAttribute('data-morechars').replace(', ', '<br>');
		this.hide('LI-paf-select');
		this.show('LI-paf-display');
	},
	editAddress : function() {
		/*
		 * show(this.get('LI-address1')); showField(this.get('LI-address2'));
		 * showField(this.get('LI-address3')); showField(this.get('LI-town'));
		 * showField(this.get('LI-county')); showField(this.get('LI-postcode'));
		 * showField(this.get('LI-country'));
		 */
	},
	showHideInput : function(obj, doShow) {
		if (obj) {
			var objStr = "LI-fieldset-" + obj.name.replace(/_(dd|mm|yy)$/, '');
			if (doShow) {
				this.show(objStr);
			} else {
				this.hide(objStr);
			}
		}
	},
	showHide : function(obj, doShow) {
		if (obj) {
			if (doShow) {
				this.show(obj);
			} else {
				this.hide(obj);
			}
		}
	},
	show : function(obj) {
		if (!(obj instanceof Object)) {
			obj = this.get(obj);
		}
		if (obj instanceof Array) {
			for (var i = 0; i < obj.length; i++) {
				this.show(obj[i]);
			}
		} else if (obj) {
			obj.className = obj.className.replace(/\s*LI-hide/g, '');
		}
		this.resize();
	},
	hide : function(obj) {
		if (!(obj instanceof Object)) {
			obj = this.get(obj);
		}
		if (obj instanceof Array) {
			for (var i = 0; i < obj.length; i++) {
				this.hide(obj[i]);
			}
		} else if (obj && !obj.classList.contains("LI-hide")) {
			obj.className += ' LI-hide';
		}
		this.resize();
	},
	hideQuestionsOnPage : function(pageIndex) {
		try {
			var n = parseInt(pageIndex, 10);
			var q = this.get("LI-pagebreak-" + n).children;
			for (var i = 0; i < q.length; i++) {
				this.hide(q[i]);
			}
		} catch(e) {}
	},
	setForm : function() {
		this.form = this.get("mgform") || this.get("LI-form") || this.get("");
	},
	reportError : function(msg, url, linenumber) {
		if (console) {
			console.log(msg);
		}
		(new Image()).src = "//" + this.host + "/inbanner/errorMail.jsp?subject=JavaScript&msg=" + encodeURIComponent(msg) + "&location=" + encodeURIComponent(url) + "&linenumber="
			+ encodeURIComponent(linenumber);
		var theDiv = document.createElement('div');
		theDiv.style.cssText = "font-family:arial;font-size:18px;border-bottom:1px solid #FFFFFF;background-color:#465D72;color:#FFFFFF;font-weight:bold;width:100%;text-align:center;height:40px;position:absolute;top:0px;left:0px;line-height:36px;box-shadow:#999 5px 5px 10px;-webkit-box-shadow:#999 5px 5px 10px;-moz-box-shadow:#999 5px 5px 10px;";
		theDiv.innerHTML = "Something went wrong!";
		document.body.appendChild(theDiv);
	},
	isIosVersion : function(major, useragent) {
		var regex = /\(iP.+; CPU .*OS (\d+)[_\d]*.*\) AppleWebKit\//;
		if (regex.test(useragent)) {
			return major == regex.exec(useragent)[1];
		}
		return false;
	},
	isMacosxVersion : function(major, minor, useragent) {
		var regex = /\(Macintosh;.*Mac OS X (\d+)_(\d+)[_\d]*.*\) AppleWebKit\//;
		if (regex.test(useragent)) {
			return major == regex.exec(useragent)[1] && minor == regex.exec(useragent)[2];
		}
		return false;
	},
	isMacEmbeddedBrowser : function(useragent) {
		var regex = /^Mozilla\/[\.\d]+ \(Macintosh;.*Mac OS X [_\d]+\) AppleWebKit\/[\.\d]+ \(KHTML, like Gecko\)$/;
		return regex.test(useragent);
	},
	isChromiumBased : function(useragent) {
		var regex = /Chrom(e|ium)/;
		return regex.test(useragent);
	},
	isSafari : function(useragent) {
		var regex = /Version\/.* Safari\//;
		return regex.test(useragent) && !this.isChromiumBased(useragent);
	},
	isChromiumVersionBetweenInclusive : function(minimumMajor, maximumMajor, useragent) {
		var regex = /Chrom[^ \/]+\/(\d+)[\.\d]* /;
		if (regex.test(useragent)) {
			var version = regex.exec(useragent)[1];
			return version >= minimumMajor && version <= maximumMajor;
		}
		return false;
	},
	isUcBrowser : function(useragent) {
		var regex = /UCBrowser\//;
		return regex.test(useragent);
	},
	isUcBrowserVersionAtLeast : function(major, minor, build, useragent) {
		var regex = /UCBrowser\/(\d+)\.(\d+)\.(\d+)[\.\d]* /;
		if (regex.test(useragent)) {
			var _major = regex.exec(useragent)[1];
			if (_major != major) {
				return _major > major;
			}
			var _minor = regex.exec(useragent)[2];
			if (_minor != minor) {
				return _minor > minor;
			}
			var _build = regex.exec(useragent)[3];
			return _build >= build;
		}
		return false;
	},
	isAffectedByWebKitSameSiteBug : function(useragent) {
		return this.isIosVersion(12, useragent) || (this.isMacosxVersion(10, 14, useragent) && (this.isSafari(useragent) || this.isMacEmbeddedBrowser(useragent)));
	},
	isDroppingUnrecognizedSameSiteCookies : function(useragent) {
		if (this.isUcBrowser(useragent)) {
			return !this.isUcBrowserVersionAtLeast(12, 13, 2, useragent);
		}
		return this.isChromiumBased(useragent) && this.isChromiumVersionBetweenInclusive(51, 66, useragent);
	},
	isSameSiteNoneIncompatible : function(useragent) {
		return this.isAffectedByWebKitSameSiteBug(useragent) || this.isDroppingUnrecognizedSameSiteCookies(useragent);
	},
	isSameSiteNoneCompatible : function(useragent) {
		return !this.isSameSiteNoneIncompatible(useragent);
	},
    getConsentCookieName : function() {
        return typeof window._consentCookieNm === "string" && window._consentCookieNm ? window._consentCookieNm : this.consentCookieName;
    },
    getConsentCookie : function() {
        var c = this.getCookie(this.getConsentCookieName());
        if (!c) {
            return null;
        }
        try {
            c = JSON.parse(c);
            if (typeof c !== "object" || c === null) {
                return null;
            }
            if (!Object.prototype.hasOwnProperty.call(c, "legitimateInterest") ||
                (c.legitimateInterest !== true && c.legitimateInterest !== false)) {
                return null;
            }
            if (!Object.prototype.hasOwnProperty.call(c, "siteImprovements") ||
                (c.siteImprovements !== true && c.siteImprovements !== false)) {
                return null;
            }
            if (!Object.prototype.hasOwnProperty.call(c, "advertising") ||
                (c.advertising !== true && c.advertising !== false)) {
                return null;
            }
            return c;
        } catch (e) {
            return null;
        }
    },
    isConsentSet : function() {
        var c = this.getConsentCookie();
        return typeof c === "object" && c !== null;
    },
    deleteCookie : function(cName) {
        this.log("deleting cookie " + cName);
        var expires = "expires=Thu, 01 Jan 1970 00:00:00 GMT";
        var secure = window.location.protocol === "https:" ? "; Secure" : "";

        document.cookie = cName + "=; " + expires + "; path=/; SameSite=Lax" + secure;
        document.cookie = cName + "=; " + expires + "; path=/; SameSite=None" + secure;

        if (this.cookieDomain) {
            document.cookie = cName + "=; " + expires + "; path=/; domain=" + this.cookieDomain + "; SameSite=Lax" + secure;
            document.cookie = cName + "=; " + expires + "; path=/; domain=" + this.cookieDomain + "; SameSite=None" + secure;
        }
    },
    deleteMuuCookies : function() {
        var win = this.win || window;
        var olay = null;
        var micro = null;
        try {
            olay = win._olay || (typeof _olay === "object" ? _olay : null);
        } catch (e) {}
        try {
            micro = win._micro || (typeof _micro === "object" ? _micro : null);
        } catch (e) {}
        if (olay && typeof olay.deleteCookie === "function") {
            olay.deleteCookie("_muu");
            olay.muu = null;
        }
        if (micro && micro !== olay && typeof micro.deleteCookie === "function") {
            micro.deleteCookie("_muu");
            micro.muu = null;
        }
    },
    deleteCookiesByPurpose : function(purpose) {
        var cookies = document.cookie.split(";");

        for (var i = 0; i < cookies.length; i++) {
            var part = cookies[i].replace(/^\s+|\s+$/g, "");
            var eqIndex = part.indexOf("=");

            if (eqIndex === -1) {
                continue;
            }
            var name = part.substring(0, eqIndex);
            if (this.getKnownCookiePurpose(name) === purpose) {
                this.deleteCookie(name);
            }
        }
    },
    applyConsentState : function() {
        if (this.consentObserved !== true) {
            return;
        }

        var c = this.getEffectiveConsentState();

        if (c.consentSet !== true) {
            this.deleteCookiesByPurpose(this.consentLegitimateInterest);
            this.deleteCookiesByPurpose(this.consentSiteImprovements);
            this.deleteCookiesByPurpose(this.consentAdvertising);
            return;
        }
        if (c.legitimateInterest !== true) {
            this.deleteCookiesByPurpose(this.consentLegitimateInterest);
        }
        if (c.siteImprovements !== true) {
            this.deleteCookiesByPurpose(this.consentSiteImprovements);
        }
        if (c.advertising !== true) {
            this.deleteCookiesByPurpose(this.consentAdvertising);
        }
    },
    isCookiePurposeAllowed : function(purpose) {
        if (this.consentObserved !== true) {
            return true;
        }
        if (purpose === this.consentEssential) {
            return true;
        }

        var c = this.getEffectiveConsentState();

        if (c.consentSet !== true) {
            return false;
        }
        if (purpose === this.consentLegitimateInterest) {
            return c.legitimateInterest === true;
        }
        if (purpose === this.consentSiteImprovements) {
            return c.siteImprovements === true;
        }
        if (purpose === this.consentAdvertising) {
            return c.advertising === true;
        }
        return false;
    },
    isCookieAllowed : function(cName, purposeOverride) {
        var purpose = purposeOverride || this.getCookiePurpose(cName);
        return this.isCookiePurposeAllowed(purpose);
    },
    getCookieSameSite : function(cName) {
        if (cName === "_magConsent") {
            return "Lax";
        }
        if (cName === "_mutm") {
            return "Lax";
        }
        if (cName === "_mdebug") {
            return "Strict";
        }
        if (cName === "mgtest") {
            return "Strict";
        }
        return "None";
    },
    setCookie : function(cName, value, exDays, purposeOverride, sameSiteOverride, fromDeferredFlush) {
        var deletion = exDays != null && exDays < 0;
        var purpose = purposeOverride || this.getCookiePurpose(cName);

        if (!deletion && !this.isCookieAllowed(cName, purpose)) {
            this.log("setCookie blocked by consent: " + cName + ", purpose=" + purpose);
            if (fromDeferredFlush !== true) {
                this.queueCookieWrite(cName, value, exDays, purpose, sameSiteOverride);
            }
            return false;
        }

        var cVal = encodeURIComponent(value);

        if (exDays != null) {
            var exdate = new Date();
            exdate.setDate(exdate.getDate() + exDays);
            cVal += "; expires=" + exdate.toUTCString();
        }

        cVal += "; path=/";

        var secure = window.location.protocol === "https:";
        var sameSite = sameSiteOverride || this.getCookieSameSite(cName);

        if (sameSite) {
            sameSite = String(sameSite).toLowerCase();

            if (sameSite === "none") {
                if (secure && this.isSameSiteNoneCompatible(navigator.userAgent)) {
                    cVal += "; Secure; SameSite=None";
                } else {
                    cVal += "; SameSite=Lax";
                }
            } else if (sameSite === "strict") {
                cVal += "; SameSite=Strict";
            } else {
                cVal += "; SameSite=Lax";
            }
        }

        if (secure && cVal.indexOf("; Secure") < 0) {
            cVal += "; Secure";
        }

        if (this.cookieDomain) {
            cVal += "; domain=" + this.cookieDomain;
        }

        var cookieString = cName + "=" + cVal;
        if (deletion) {
            this.log("deleting cookie " + cookieString);
        } else {
            this.log("setting cookie " + cookieString);
        }
        document.cookie = cookieString;

        var stored = this.getCookie(cName);
        if (deletion) {
            this.log("cookie deletion result for " + cName + ": " + (stored === null ? "deleted" : "still present"));
            return stored === null;
        }
        this.log("cookie write result for " + cName + ": " + (stored === null ? "NOT STORED" : stored));
        return stored !== null;
    },
    queueCookieWrite : function(cName, value, exDays, purposeOverride, sameSiteOverride) {
        this.pendingCookieWrites.push({
            cName: cName,
            value: value,
            exDays: exDays,
            purposeOverride: purposeOverride,
            sameSiteOverride: sameSiteOverride
        });
    },
    flushPendingCookieWrites : function() {
        if (!this.pendingCookieWrites || this.pendingCookieWrites.length === 0) {
            return;
        }
        var remaining = [];
        for (var i = 0; i < this.pendingCookieWrites.length; i++) {
            var item = this.pendingCookieWrites[i];
            if (this.isCookieAllowed(item.cName, item.purposeOverride)) {
                this.setCookie(item.cName, item.value, item.exDays, item.purposeOverride, item.sameSiteOverride, true);
            } else {
                remaining.push(item);
            }
        }
        this.pendingCookieWrites = remaining;
    },
	getCookie : function(cName) {
		var i, x, y, ARRcookies = document.cookie.split(";");
		for (i = 0; i < ARRcookies.length; i++) {
			x = ARRcookies[i].substring(0, ARRcookies[i].indexOf("="));
			y = ARRcookies[i].substring(ARRcookies[i].indexOf("=") + 1);
			x = x.replace(/^\s+|\s+$/g, "");
			if (x == cName) {
				return decodeURIComponent(y);
			}
		}
		return null;
	},
    isIpAddress : function(hostname) {
        return /^(?:\d{1,3}\.){3}\d{1,3}$/.test(hostname) || hostname.indexOf(":") >= 0;
    },
    setCookieDomain : function() {
        var hostname = this.win.location.hostname;
        if (hostname === "localhost" || this.isIpAddress(hostname)) {
            this.cookieDomain = null;
            return;
        }
        var ccSLDs = ["com", "net", "org", "gov", "edu", "ac", "co", "name", "sch", "mil"];
        var bits = hostname.split(".").reverse();
        this.cookieDomain = null;
        for (var i = 1; i < bits.length; i++) {
            if (this.isObjectInArray(bits[i], ccSLDs)) {
                continue;
            }
            var candidateDomain = "." + bits.slice(0, i + 1).reverse().join(".");
            this.cookieDomain = candidateDomain;

            if (this.areCookiesEnabled()) {
                return;
            }
        }
        this.cookieDomain = null;
    },
    areCookiesEnabled : function() {
        this.setCookie("mgtest", "v", 24, this.consentEssential);
        if (this.getCookie("mgtest")) {
            this.setCookie("mgtest", "", -24, this.consentEssential);
            return true;
        }
        return false;
    },
	applyCookies : function(a, applyAll) {
		var c = this.getCookie(this.msprefix + a);
		if (!c)
			return;
		var cs = c.split("|");
		this.ms = this.ms || cs[0];
		this.msai = this.msai || cs[2];
		this.msd = this.msd || cs[3];
		if (applyAll && !this.ml) {
			this.ml = cs[1];
		}
		if (cs.length > 6 && !this.mflt) {
			this.mflt = cs[4];
			this.mfl = cs[5];
			this.mfln = cs[6];
		}
	},
    resetViewCookies : function() {
        if (typeof _olay === 'object' && _olay !== null) {
            _olay.resetViewCookies();
        }
    },
    postConsentSet : function(consentState) {
        this.receiveConsentState(consentState);
    },
    initConsentMessageListener : function() {
        if (this.consentMessageListenerInitialised === true) {
            return;
        }
        this.consentMessageListenerInitialised = true;
        this.eventPush(window, "message", this.closure(this, function(event) {
            var data = event.data;
            if (!data || typeof data !== "object") {
                return;
            }
            // only the parent window (where _olay runs) may talk consent to this form
            if (event.source !== window.parent) {
                if (data.source === "MAG_OVERLAY" || data.source === "MAG_CONSENT") {
                    this.log("ignored " + data.type + " from a window other than the parent");
                }
                return;
            }
            if (data.type === "MAG_OLAY_READY" && data.source === "MAG_OVERLAY") {
                this.requestConsentState();
                return;
            }
            if (data.type === "MAG_CONSENT_STATE" && data.source === "MAG_CONSENT") {
                this.receiveConsentState(data.state);
            }
        }));
    },
    initFormInteractionListener : function() {
        if (this.formInteractionListenerInitialised === true) {
            return;
        }
        this.formInteractionListenerInitialised = true;
        this.eventPush(document, "focusin", this.closure(this, function(event) {
            if (this.formInteractionMessageSent === true) {
                return;
            }
            var target = event.target || event.srcElement;
            if (!target || !target.tagName || !/^(INPUT|SELECT|TEXTAREA|OPTION)$/.test(target.tagName.toUpperCase())) {
                return;
            }
            try {
                if (window.parent) {
                    window.parent.postMessage({
                        type: "MAG_FORM_INTERACTION",
                        source: "MAG_MICRO"
                    }, "*");
                    this.formInteractionMessageSent = true;
                }
            } catch (e) {
                this.log(e);
            }
        }));
    },
    requestConsentState : function() {
        if (this.consentObserved !== true) {
            return;
        }
        try {
            if (window.parent && window.parent !== window) {
                window.parent.postMessage({
                    type: "MAG_CONSENT_REQUEST",
                    source: "MAG_MICRO"
                }, "*");
            }
        } catch (e) {
            this.log(e);
        }
    },
    receiveConsentState : function(state) {
        if (!state || typeof state !== "object" || state === null) {
            return;
        }
        if (this.consentObserved !== true) {
            return;
        }
        if (state.consentSet !== true && state.consentSet !== false) {
            return;
        }
        this.consentState = state;
        this.applyConsentState();

        if (state.consentSet === true) {
            this.flushPendingCookieWrites();
        }
    },
    setExternalConsentState : function(state) {
        if (!state || typeof state !== "object") {
            return false;
        }

        if (state.consentSet !== true && state.consentSet !== false) {
            return false;
        }

        if (state.consentSet === true &&
            ((state.legitimateInterest !== true && state.legitimateInterest !== false) ||
                (state.siteImprovements !== true && state.siteImprovements !== false) ||
                (state.advertising !== true && state.advertising !== false))) {
            return false;
        }

        this.externalConsentState = {
            essential: true,
            legitimateInterest: state.legitimateInterest === true,
            siteImprovements: state.siteImprovements === true,
            advertising: state.advertising === true,
            consentSet: state.consentSet
        };

        window._magExternalConsentState = this.externalConsentState;

        if (window._olay && typeof window._olay.setExternalConsentState === "function") {
            window._olay.setExternalConsentState(this.externalConsentState);
        }

        this.applyConsentState();

        if (state.consentSet === true) {
            this.flushPendingCookieWrites();
        }

        return true;
    },
    consumeExternalConsentState : function() {
        if (!window._magExternalConsentState) {
            return false;
        }

        return this.setExternalConsentState(
            window._magExternalConsentState
        );
    },
    getEffectiveConsentState : function() {
        if (this.externalConsentState !== null) {
            return this.externalConsentState;
        }

        if (this.consentState && (this.consentState.consentSet === true || this.consentState.consentSet === false)) {
            return {
                essential: true,
                legitimateInterest: this.consentState.consentSet === true && this.consentState.legitimateInterest === true,
                siteImprovements: this.consentState.consentSet === true && this.consentState.siteImprovements === true,
                advertising: this.consentState.consentSet === true && this.consentState.advertising === true,
                consentSet: this.consentState.consentSet === true
            };
        }

        var c = this.getConsentCookie();
        if (c !== null) {
            return {
                essential: true,
                legitimateInterest: c.legitimateInterest === true,
                siteImprovements: c.siteImprovements === true,
                advertising: c.advertising === true,
                consentSet: true
            };
        }

        return {
            essential: true,
            legitimateInterest: false,
            siteImprovements: false,
            advertising: false,
            consentSet: false
        };
    },
	setDclTime : function(reset) {
		if (reset === true) {
			this.dclTime = new Date().getTime();
			return;
		}
		try {
			/** @namespace performance */
			var t = performance.timing;
			/** @namespace t.domContentLoadedEventStart */
			if (t.domContentLoadedEventStart > 0) {
				/** @namespace t.domLoading */
				var dcl = t.domContentLoadedEventStart - t.domLoading;
				this.dclTime = t.domContentLoadedEventStart;
				this.log("domContentLoaded at " + dcl + "ms");
				this.log(this.ver);
			} else {
				this.eventPush(window, 'load', this.closure(this, this.setDclTime));
			}
		} catch (e) {
			this.dclTime = new Date().getTime();
		}
	},
	reopenLightbox : function(type) {
		if (typeof this.lightboxObject === 'object' && this.lightboxObject !== null && type) {
			try {
				this.closeLightBox();
				switch (type) {
					case "extrainfo":
						this.openExtraInfoLightbox(this.lightboxObject);
						break;
					case "image":
						this.openImageLightbox(this.lightboxObject);
						break;
					default:
						break;
				}
			} catch(e) {}
		}
	},
	init : function(im) {
        if (!im)
            return;
        this.setDclTime();
		this.host = im.host;
		this.cdn = im.cdn || 'd39ion77s0ucuz.cloudfront.net';
        if (im.consentPackagingFallbackEnabled === true) {
            this.consentPackagingFallbackEnabled = true;
        }
		if (im.iframe) {
			this.win = window.parent;
		}
        try {
            /* Use "window._micro = this;" instead of "this.win._micro = this;" to keep the public _micro instance
             * in the window that owns this script and its form. For any iframe _micro, this.win intentionally
             * points at the parent for overlay messaging and viewport work; publishing through this.win would
             * overwrite the host page's own _micro instance and make its global callbacks operate on an embedded form.
             */
            window._micro = this;
        } catch (e) {}
		this.setCookieDomain();
		this.startDebug();
        this.initConsentMessageListener();
        this.initFormInteractionListener();
        this.consumeExternalConsentState();
        this.requestConsentState();
        this.applyConsentState();
        if (this.consentObserved === true && window._olay && typeof window._olay.setConsentObserved === "function") {
            window._olay.setConsentObserved(true);
        }
		if (this.initialised)
			return;
		this.im = im;
        this.muu = im.muu || this.getQueryParam("_muu") || this.getCookie("_muu");
		if (im.country) {
			this.country = im.country;
		}
		if (im.token) {
			this.token = im.token;
		}
		if (im.urls) {
			this.urls = im.urls;
		}
		if (im.mpl) {
			this.mpl = im.mpl;
		}
		if (im.mp) {
			this.mp = im.mp;
		}
		if (typeof im.eventActivated != 'undefined') {
			this.eventActivated = im.eventActivated;
		}
		if (im.layoutType) {
			this.mlt = im.layoutType;
		}
		try {
			this.isIOS = /iphone|ipod|ipad/.test(window.navigator.userAgent.toLowerCase());
		} catch(e) {
			if (console) console.log("failed to test if iOS");
		}

		if (this.mlt === 'microsite') {
			var _ma = this.nullOrNumber(this.getQueryParam("_ma"));
			var _ml = this.nullOrNumber(this.getQueryParam("_ml"));
			var _mcl = this.getQueryParam("_mcl");
			var _mlt = this.getQueryParam("_mlt");
			var _ms = this.nullOrNumber(this.getQueryParam("_ms"));
			var _msd = this.getLongQueryParam("_msd", "awc");
			var _msai = this.getQueryParam("_msai");
			var _last = this.nullOrNumber(this.getCookie(this.msprefix + 'Last'));
			var _override = this.nullOrNumber(this.getCookie(this.msprefix + 'Override'));
			this.msref = this.nullOrNumber(this.getQueryParam("_msref", "_awid"));
			this.msname = this.nullOrNumber(this.getQueryParam("_msname", "_awname"));

			this.mlead = this.nullOrNumber(this.getQueryParam("_mlead"));

			this.ma = _ma || im.ad;
			this.ml = _ml || im.layout;
			this.mcl = _mcl || im.clientId;
			this.mlt = im.layoutType || _mlt || this.mlt;
			this.mflt = this.getQueryParam("_mflt", "fromLayoutType");
			this.mfl = this.getQueryParam("_mfl", "fromLayout");
			this.mfln = this.getQueryParam("_mfln");
			this.fromAd = im.fromAd || this.getQueryParam("_mba");

			if (_last && !_ma && this.win.location.search.substring(1).indexOf('_ma=') >= 0) {
				// bad url - read last served
				this.ma = _last;
				this.applyCookies(this.ma, true);
				// } else if (!_ma && _override) {
				//	 this.ma = _override;
				//	 this.ml = null;
				//	 this.applyCookies(this.ma, true);
			} else if (!(_ms || _msd || _msai || _ml)) {
				this.applyCookies(this.ma, false);
			}

			this.ms = _ms || im.site;
			this.msd = _msd;
			this.msai = _msai;

		} else if (this.mlt === 'overlay') {
			this.ma = im.ad;
			this.ml = im.layout;
			this.mcl = im.clientId;
			this.mlt = im.layoutType;
			this.ms = im.site;
			this.msd = this.nullToEmpty(im.msd);
			this.msai = this.nullToEmpty(im.msai);
			this.fromAd = im.fromAd;

			if (!this.ms) {
				this.applyCookies(this.ma, false);
			}
		}

		this.mgclid = this.getLongQueryParam("gclid", "_mgclid");
		this.mfbclid = this.getLongQueryParam("fbclid", "_mfbclid");
		this.mobclid = this.getLongQueryParam("obclid", "_mobclid");
		this.mtblci = this.getLongQueryParam("tblci", "_mtblci");

		this.storeUTMTags();

		this.mclk = this.getQueryParam("_mclk");
		var ck = this.ms + "|" + this.ml + "|" + this.nullToEmpty(this.msai) + "|" + this.nullToEmpty(this.msd) + "|" + this.nullToEmpty(this.mflt) + "|" + this.nullToEmpty(this.mfl) + "|"
			+ this.nullToEmpty(this.mfln);
		this.setCookie(this.msprefix + this.ma, ck, 30, this.consentEssential);
		this.setCookie(this.msprefix + 'Last', this.ma, 1, this.consentEssential);
		this.referrer = document.referrer;
		this.page = this.win.location.href;
		if (im.contentPreloaded) {
			this.ma = im.ad;
			this.ml = im.layout;
			this.initForm();
			this.whenReady(this.closure(this, this.track));
		} else {
			this.getContent();
		}
		this.initVisibility();
		this.initialised = true;
	},
	clickFileInput : function(obj) {
		if (obj && obj.id) {
			var fileInput = this.get(obj.id.replace("LI-file-in", "LI-field"));
			if (fileInput) {
				fileInput.click();
				this.fileInputClicked = fileInput; // workaround for IE10
			}
		}
	},
	applyFileInputClick : function(obj) {
		if (obj) this.eventPush(obj, 'click', this.closure(this, function() { this.clickFileInput(obj); }, obj));
	},
	applyRemoveFile : function(obj) {
		if (obj) this.eventPush(obj, 'click', this.closure(this, function() { this.removeFile(obj); }, obj));
	},
	applyExtraInfo : function(obj) {
		if (obj) this.eventPush(obj, 'click', this.closure(this, function() { this.openExtraInfoLightbox(obj); }, obj));
	},
	applyImageLightbox : function(obj) {
		if (obj) this.eventPush(obj, 'click', this.closure(this, function() { this.openImageLightbox(obj); }, obj));
	},
	setUpFileUpload : function() {
		var fileIns = this.getElementsByClassNames(["LI-file-in"], this.form);
		for (var i = 0; i < fileIns.length; i++) {
			this.applyFileInputClick(fileIns[i]);
		}
		var fileRms = this.getElementsByClassNames(["LI-file-rmv"], this.form);
		for (var j = 0; j < fileRms.length; j++) {
			this.applyRemoveFile(fileRms[j]);
		}
	},
	setUpExtraInfo : function() {
		var extras = this.getElementsByClassNames(["LI-extra-info"]);
		for (var i = 0; i < extras.length; i++) {
			this.applyExtraInfo(extras[i]);
		}
	},
	setUpImageLightbox : function() {
		this.dragEventStart = this.isTouch() ? 'touchstart' : 'mousedown';
		this.dragEventMove = this.isTouch() ? 'touchmove' : 'mousemove';
		this.dragEventEnd = this.isTouch() ? 'touchend' : 'mouseup';
		var imgs = this.getElementsByClassNames(["LI-img"], this.form);
		for (var i = 0; i < imgs.length; i++) {
			this.applyImageLightbox(imgs[i]);
		}
	},
	forcePageReload : function() {
		var now = new Date().getTime();
		if (now > this.dclTime + 1000 * 60 * 60 * 8) {
			if (!this.submitted) {
				var f = this.get("LI-form");
				if (f) f.innerHTML = "<div style='font-family:inherit;color:inherit;font-size:1.2em;font-weight:bolder;padding:30px 5px 50px;line-height:1.5;'>Please <a style='color:inherit' href='javascript:window.location.reload(true)'>reload</a> the page to continue.</div>";
			}
			clearInterval(this.pageReloadInterval);
			this.pageReloadInterval = null;
		}
	},
	setPageReloadInterval : function() {
		this.pageReloadInterval = setInterval(this.closure(this, this.forcePageReload), 1000 * 60 * 15); // check every 15 mins
	},
	initForm : function() {
		this.setForm();
		this.submitPending = this.submitted = false;
		this.applyPlaceholders();
		this.setUpPages();
		this.setUpExtraInfo();
		this.setUpImageLightbox();
		this.applyValidation();
		if (typeof this.setInitCountry === 'function')
			this.setInitCountry();
		this.applyLightBox();
		this.applyDataLink();
		this.eventPush(this.form, 'submit', this.closure(this, this.submit));
		var paf = this.get('LI-paf-display');
		if (paf) {
			var tags = this.getElementsByTagNames("a", paf);
			for (var j = 0; j < tags.length; j++) {
				if (tags[j].className == 'LI-link') {
					tags[j].onclick = null;
					this.eventPush(tags[j], 'click', this.closure(this, this.showAddressLookup));
				}
			}
		}
		this.setUpFileUpload();
		this.initResize(this.im.root);
		this.log("initForm complete");
		if (this.mlt === 'overlay') {
			this.win.postMessage("_mloaded", "*");
		}
		window._mev = window._mev || [];
		if (this.retrievableAnswers) this.setPageReloadInterval();
		//console.log("hello charles! form initialised");
		this.postLoad();
	},
	initVisibility : function() {
		/** @namespace this.win.document.visibilityState */
		if (this.win.document.visibilityState) {
			if ("visible" === this.win.document.visibilityState) {
				this.setIsVisible(true);
			} else {
				this.setIsVisible(false);
				//visibility api exist but not visible
				this.eventPush(this.win.document, 'visibilitychange', this.closure(this, function() {
					if ("visible" === this.win.document.visibilityState) {
						this.setIsVisible(true);
					}
				}));
			}
		}
	},
	setIsVisible : function(isVisible) {
		if (this.isVisible) {
			//do nothing
			return;
		}
		this.isVisible = isVisible;
		var ev = this.isVisible ? 'page_visible' : 'page_not_visible';
		if (this.eventActivated) {
			var src = '//' + this.host + '/li/event?_ma=' + this.ma + '&_ms=' + this.ms + '&_mlt=' + this.mlt + '&_ml=' + this.ml +
				'&eventName=' + ev + '&_mclk=' + this.mclk + '&_mpl=' + this.mpl +
				'&_mflt=' + this.mflt + '&_mfl=' + this.mfl + '&_muu=' + this.muu +
				'&img=1&referer=' + encodeURIComponent(this.page);
			this.appendUTMTags(src);
			(new Image()).src = src;
		}
		this.log("setIsVisible: " + isVisible);
	},
	isMagConsole : function() {
		try {
			return this.win.location.href.indexOf('app/MainApp') > 0;
		} catch (e) {
			return false;
		}
	},
	cleanString : function(s, len) {
		if (s) {
			if (s.length > len)
				s = s.substr(0, len);
			s = s.replace(/^\s+|\s+$/g, "");
			s = s.replace(/["<>]+/g, "");
		}
		return s;
	},
	nullOrNumber : function(s) {
		if (s) {
			var r = new RegExp("^[0-9]+$", "ig");
			if (r.test(s))
				return s;
		}
		return null;
	},
	nullToEmpty : function(s) {
		return s || "";
	},
	closure : function() {
		var s = Array.prototype.slice, a = s.call(arguments), o = a.shift(), m = a.shift();
		return function() {
			return m.apply(o, a.concat(s.call(arguments)));
		};
	},
	toString : function() {
		return this.ma + "-" + this.ml;
	},
	isArray : function(arr) {
		console.log("owl isArray");
		return Array.isArray(arr);
	}
};

if (typeof String.prototype.endsWith != 'function') {
	String.prototype.endsWith = function(str) {
		return this.substring(this.length - str.length, this.length) === str;
	}
}

if (!Object.entries) {
	Object.entries = function(obj) {
		var ownProps = Object.keys(obj),
			i = ownProps.length,
			resArray = new Array(i);
		while (i--)
			resArray[i] = [ownProps[i], obj[ownProps[i]]];
		return resArray;
	};
}

if (!Object.keys) {
	Object.keys = (function() {
		'use strict';
		var hasOwnProperty = Object.prototype.hasOwnProperty,
			hasDontEnumBug = !({ toString : null }).propertyIsEnumerable('toString'),
			dontEnums = [
				'toString',
				'toLocaleString',
				'valueOf',
				'hasOwnProperty',
				'isPrototypeOf',
				'propertyIsEnumerable',
				'constructor'
			],
			dontEnumsLength = dontEnums.length;

		return function(obj) {
			if (typeof obj !== 'function' && (typeof obj !== 'object' || obj === null)) {
				throw new TypeError('Object.keys called on non-object');
			}

			var result = [], prop, i;

			for (prop in obj) {
				if (hasOwnProperty.call(obj, prop)) {
					result.push(prop);
				}
			}
			if (hasDontEnumBug) {
				for (i = 0; i < dontEnumsLength; i++) {
					if (hasOwnProperty.call(obj, dontEnums[i])) {
						result.push(dontEnums[i]);
					}
				}
			}
			return result;
		};
	}());
}
if (!Array.isArray) {
	Array.isArray = function(arg) {
		return Object.prototype.toString.call(arg) === '[object Array]';
	};
}

function arrayFrom(arr, callback, thisArg) {
	var _arr = [],
		k = [],
		i = 0;
	try {
		if (window.Set && arr instanceof Set) {
			arr.forEach(function(v) {
				k.push(v);
			});
			arr = k;
		}
		for (var i = 0; i < arr.length; i++) {
			_arr[i] = callback ? callback.call(thisArg, arr[i], i, arr) : arr[i];
		}
	} catch(e) {}
	return _arr;
}
Array.from = Array.from || arrayFrom;

___mgs.push(_micro);
try {
	var _olay_micro = _micro;
	if (typeof _im !== 'undefined') {
		_micro.whenReady(_micro.closure(_micro, _micro.init, _im));
	}
} catch (e) {
	if (console) {
		console.log(e);
	}
}
