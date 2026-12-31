import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, doc, onSnapshot } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
const configured = firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("YOUR_");
if (configured) {
  try {
    const app = initializeApp(firebaseConfig); const db = getFirestore(app);
    onSnapshot(doc(db, "school", "website"), snap => {
      if (!snap.exists()) return; const d = snap.data();
      const setText = (id, value) => { const el=document.getElementById(id); if(el && value) el.textContent=value; };
      setText("principalName", d.principalName); setText("principalMessage", d.principalMessage);
      setText("admissionDates", d.admissionDates); setText("feeStructure", d.feeStructure);
      setText("timetableTitle", d.timetableTitle); setText("timetableDescription", d.timetableDescription);
      const photo=document.getElementById("principalPhoto"); if(photo && d.principalPhoto) photo.src=d.principalPhoto;
      const hero=document.querySelector(".hero-image"); if(hero && d.heroImage) hero.style.backgroundImage=`url("${d.heroImage}")`;
      const about=document.querySelector(".about-visual img"); if(about && d.aboutImage) about.src=d.aboutImage;
      const logo=document.querySelectorAll(".brand-logo"); if(d.schoolLogo) logo.forEach(img=>img.src=d.schoolLogo);
      const gallery=document.querySelector(".gallery-main img"); if(gallery && d.galleryImage) gallery.src=d.galleryImage;
      const tl=document.getElementById("timetableLink"); if(tl && d.timetableUrl){tl.href=d.timetableUrl;tl.textContent="Download timetable ↗";tl.setAttribute("download","");}
      const fl=document.getElementById("feeLink"); if(fl && d.feePdfUrl){fl.href=d.feePdfUrl;fl.textContent="Download fee structure ↗";fl.setAttribute("target","_blank");}
    });
  } catch(e) { console.error("School content could not load",e); }
}
