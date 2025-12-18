<div id="pins-gallery" class="gallery-grid">
    
</div>

<script type="module">
    import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
    import { getFirestore, collection, getDocs } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

    const firebaseConfig = {
        apiKey: "{{ config('services.firebase.api_key') }}",
        authDomain: "{{ config('services.firebase.auth_domain') }}",
        projectId: "{{ config('services.firebase.project_id') }}",
    };

    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);

    async function loadPins() {
        const pinsRef = collection(db, "pins");
        const snapshot = await getDocs(pinsRef);

        const container = document.getElementById("pins-gallery");

        snapshot.forEach(doc => {
            const pin = doc.data();

            console.log(pin);

            container.insertAdjacentHTML("beforeend", `
                <div class="gallerycard">
                    <img class="gallerycard__img" src="${pin.imageUrl}" alt="${pin.Title}">
                    <div class="gallerycard__title">${pin.Title}</div>
                </div>
            `);
        });
    }

    loadPins();
</script>