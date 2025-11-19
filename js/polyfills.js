/**
 * Polyfills for iPad 3 (iOS 9.3.5) compatibility
 * This file provides fallbacks for features not available in older Safari browsers
 */

// Polyfill for fetch API (not available in iOS 9)
(function () {
	"use strict";

	if (typeof window.fetch !== "undefined") {
		return;
	}

	/**
	 * Basic fetch polyfill using XMLHttpRequest
	 * @param {string} url - The URL to fetch
	 * @param {object} opts - Fetch options
	 * @returns {Promise} Promise that resolves with response
	 */
	window.fetch = function (url, opts) {
		var options = opts || {};
		return new Promise(function (resolve, reject) {
			var xhr = new XMLHttpRequest();
			xhr.open(options.method || "GET", url, true);

			if (options.headers) {
				Object.keys(options.headers).forEach(function (key) {
					xhr.setRequestHeader(key, options.headers[key]);
				});
			}

			xhr.onload = function () {
				var response = {
					ok: xhr.status >= 200 && xhr.status < 300,
					status: xhr.status,
					statusText: xhr.statusText,
					text () {
						return Promise.resolve(xhr.responseText);
					},
					json () {
						return Promise.resolve(JSON.parse(xhr.responseText));
					}
				};
				resolve(response);
			};

			xhr.onerror = function () {
				reject(new TypeError("Network request failed"));
			};

			xhr.ontimeout = function () {
				reject(new TypeError("Network request timed out"));
			};

			xhr.send(options.body || null);
		});
	};
}());

// Polyfill for Number.isInteger (not available in iOS 9)
if (!Number.isInteger) {
	Number.isInteger = function (value) {
		return typeof value === "number" && isFinite(value) && Math.floor(value) === value;
	};
}

// Polyfill for Array.from (limited support in iOS 9)
if (!Array.from) {
	Array.from = function (arrayLike) {
		var items = Object(arrayLike);
		var len = items.length >>> 0;
		var A = new Array(len);
		var k = 0;
		while (k < len) {
			A[k] = items[k];
			k += 1;
		}
		return A;
	};
}

// Polyfill for String.prototype.includes
if (!String.prototype.includes) {
	String.prototype.includes = function (search, start) {
		var startPos = typeof start !== "number" ? 0 : start;

		if (startPos + search.length > this.length) {
			return false;
		}
		return this.indexOf(search, startPos) !== -1;
	};
}

// Polyfill for Array.prototype.includes
if (!Array.prototype.includes) {
	Array.prototype.includes = function (searchElement, fromIndex) {
		var O = Object(this);
		var len = parseInt(O.length, 10) || 0;
		if (len === 0) {
			return false;
		}
		var n = parseInt(fromIndex, 10) || 0;
		var k;
		if (n >= 0) {
			k = n;
		} else {
			k = len + n;
			if (k < 0) {
				k = 0;
			}
		}
		while (k < len) {
			if (O[k] === searchElement) {
				return true;
			}
			k++;
		}
		return false;
	};
}

// Polyfill for Array.prototype.find
if (!Array.prototype.find) {
	Array.prototype.find = function (predicate) {
		if (this === null) {
			throw new TypeError("Array.prototype.find called on null or undefined");
		}
		if (typeof predicate !== "function") {
			throw new TypeError("predicate must be a function");
		}
		var list = Object(this);
		var length = list.length >>> 0;
		var thisArg = arguments[1];
		var value;

		for (var i = 0; i < length; i++) {
			value = list[i];
			if (predicate.call(thisArg, value, i, list)) {
				return value;
			}
		}
		return undefined;
	};
}

// Polyfill for Array.prototype.findIndex
if (!Array.prototype.findIndex) {
	Array.prototype.findIndex = function (predicate) {
		if (this === null) {
			throw new TypeError("Array.prototype.findIndex called on null or undefined");
		}
		if (typeof predicate !== "function") {
			throw new TypeError("predicate must be a function");
		}
		var list = Object(this);
		var length = list.length >>> 0;
		var thisArg = arguments[1];
		var value;

		for (var i = 0; i < length; i++) {
			value = list[i];
			if (predicate.call(thisArg, value, i, list)) {
				return i;
			}
		}
		return -1;
	};
}

// Polyfill for Object.values
if (!Object.values) {
	Object.values = function (obj) {
		var res = [];
		for (var key in obj) {
			if (obj.hasOwnProperty(key)) {
				res.push(obj[key]);
			}
		}
		return res;
	};
}

// Polyfill for Object.entries
if (!Object.entries) {
	Object.entries = function (obj) {
		var res = [];
		for (var key in obj) {
			if (obj.hasOwnProperty(key)) {
				res.push([key, obj[key]]);
			}
		}
		return res;
	};
}

// Polyfill for Object.keys (enhanced version)
if (!Object.keys) {
	Object.keys = function (obj) {
		var keys = [];
		for (var key in obj) {
			if (obj.hasOwnProperty(key)) {
				keys.push(key);
			}
		}
		return keys;
	};
}

// Polyfill for CustomEvent
if (typeof window.CustomEvent !== "function") {

	/**
	 * CustomEvent polyfill for older browsers
	 * @param {string} event - The event type
	 * @param {object} params - Event parameters
	 * @returns {Event} The custom event
	 */
	function CustomEvent (event, params) {
		var eventParams = params || { bubbles: false, cancelable: false, detail: undefined };
		var evt = document.createEvent("CustomEvent");
		evt.initCustomEvent(event, eventParams.bubbles, eventParams.cancelable, eventParams.detail);
		return evt;
	}

	CustomEvent.prototype = window.Event.prototype;
	window.CustomEvent = CustomEvent;
}

// Polyfill for requestAnimationFrame
(function () {
	var lastTime = 0;
	var vendors = ["webkit", "moz"];
	for (var x = 0; x < vendors.length && !window.requestAnimationFrame; ++x) {
		window.requestAnimationFrame = window[`${vendors[x]}RequestAnimationFrame`];
		window.cancelAnimationFrame = window[`${vendors[x]}CancelAnimationFrame`] || window[`${vendors[x]}CancelRequestAnimationFrame`];
	}

	if (!window.requestAnimationFrame) {
		window.requestAnimationFrame = function (callback) {
			var currTime = new Date().getTime();
			var timeToCall = Math.max(0, 16 - (currTime - lastTime));
			var id = window.setTimeout(function () {
				callback(currTime + timeToCall);
			}, timeToCall);
			lastTime = currTime + timeToCall;
			return id;
		};
	}

	if (!window.cancelAnimationFrame) {
		window.cancelAnimationFrame = function (id) {
			clearTimeout(id);
		};
	}
}());

// Add console.debug if not available
if (!window.console) {
	window.console = {};
}
if (!window.console.debug) {
	window.console.debug = window.console.log || function () {};
}
if (!window.console.info) {
	window.console.info = window.console.log || function () {};
}
if (!window.console.warn) {
	window.console.warn = window.console.log || function () {};
}
if (!window.console.error) {
	window.console.error = window.console.log || function () {};
}
