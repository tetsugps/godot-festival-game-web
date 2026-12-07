/*
 * Anonymous play counts with GoatCounter (https://www.goatcounter.com/).
 * No cookies and no personal data; it counts page views and named play
 * events such as "journey/clear-3" sent from the game.
 *
 * Counting is OFF while FESTIVAL_GOATCOUNTER_CODE is empty. To turn it on,
 * create a GoatCounter site and put its code here (for "kohaku.goatcounter.com"
 * the code is "kohaku"). Only the official GitHub Pages address is counted,
 * so local tests and copies on other sites never send anything.
 */
window.FESTIVAL_GOATCOUNTER_CODE = "";
window.FESTIVAL_ANALYTICS_HOST = "tetsugps.github.io";
window.festivalTrack = function () {};

(function loadFestivalAnalytics() {
	const code = window.FESTIVAL_GOATCOUNTER_CODE;
	if (!code || location.hostname !== window.FESTIVAL_ANALYTICS_HOST) return;

	const queue = [];
	function send(name) {
		window.goatcounter.count({ path: "event/" + name, title: name, event: true });
	}
	window.festivalTrack = function (name) {
		if (typeof name !== "string" || !/^[a-z]+\/[a-z0-9-]+$/.test(name)) return;
		if (window.goatcounter && typeof window.goatcounter.count === "function") send(name);
		else queue.push(name);
	};

	const script = document.createElement("script");
	script.async = true;
	script.src = "https://gc.zgo.at/count.js";
	script.dataset.goatcounter = "https://" + encodeURIComponent(code) + ".goatcounter.com/count";
	script.onload = function () {
		while (queue.length) send(queue.shift());
	};
	document.head.appendChild(script);
})();
