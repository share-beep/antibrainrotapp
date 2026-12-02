/* =====================================================================
   SETTINGS
   ===================================================================== */

window.APP_CONFIG = {
  /* The address of your feedback server (Cloudflare Worker).
     Paste it between the quotes, for example:
     "https://anti-brain-rot-feedback.yourname.workers.dev"
     Leave it empty ("") until the server is ready.                    */
  feedbackServer: "",

  /* Background music (the button in the bottom-left corner).
     You can also paste these links in the music panel inside the app.
     radioUrl: the radio's own https:// live stream address.
     playlist: a YouTube playlist link (Share → Copy link on YouTube). */
  music: {
    source: "youtube",              // what plays first: "youtube" or "radio"
    radioName: "Radyo Voyage",
    radioUrl: "https://live.radyovoyage.com",
    playlist: "https://www.youtube.com/playlist?list=PLqbnXOQwShKPD6_1_x2iP4rxXHRVHqtjP"   // Dünyadan Sesler
  }
};
