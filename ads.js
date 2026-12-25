/* AdSense publisher ID; keep test mode enabled until H5 Games Ads is approved. */
window.FESTIVAL_ADS_PUBLISHER_ID = "ca-pub-8805410383938800";
window.FESTIVAL_ADS_TEST_MODE = true;
window.festivalAdsReady = false;

window.requestFestivalAd = function (type, name) {
	if (!window.festivalAdsReady || typeof window.adBreak !== "function") return false;
	window.adBreak({
		type: type,
		name: name,
		beforeAd: function () {
			if (typeof window.godotSetAudioMuted === "function") window.godotSetAudioMuted(true);
			if (typeof window.godotAdBreakStarted === "function") window.godotAdBreakStarted();
		},
		adBreakDone: function () {
			if (typeof window.godotSetAudioMuted === "function") window.godotSetAudioMuted(false);
			if (typeof window.godotAdBreakDone === "function") window.godotAdBreakDone();
		}
	});
	return true;
};

(function loadFestivalAds() {
	const publisherId = window.FESTIVAL_ADS_PUBLISHER_ID;
	if (!publisherId) return;

	// Queue calls until adsbygoogle.js is ready, as required by the Ad Placement API.
	window.adsbygoogle = window.adsbygoogle || [];
	window.adBreak = window.adConfig = function (options) {
		window.adsbygoogle.push(options);
	};

	const script = document.createElement("script");
	script.async = true;
	script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(publisherId);
	script.crossOrigin = "anonymous";
	script.dataset.adClient = publisherId;
	if (window.FESTIVAL_ADS_TEST_MODE) script.dataset.adbreakTest = "on";
	script.onload = function () {
		if (typeof window.adConfig !== "function" || typeof window.adBreak !== "function") return;
		window.adConfig({ preloadAdBreaks: "on", sound: "on" });
		window.festivalAdsReady = true;
	};
	document.head.appendChild(script);
})();
