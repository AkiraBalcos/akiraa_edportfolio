
const map = L.map("map").setView([8.370, 124.852], 14);

// OpenStreetMap Layer
const openStreetMap = L.tileLayer(
    'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }
);

// Satellite Layer
const satellite = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics, and the GIS User Community'
    }
);

// Terrain Layer
const terrain = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    {
        maxZoom: 19,
        attribution: 'Tiles &copy; Esri and its data providers'
    }
);

// Hillshade Layer
const hillshade = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}',
    {
        maxZoom: 19,
        maxNativeZoom: 16,
        opacity: 0.35
    }
);

// Default map
openStreetMap.addTo(map);

// Map switcher
const baseMaps = {
    "Street Map": openStreetMap,
    "Satellite": satellite,
    "Terrain": terrain
};

const overlayMaps = {
    "Hillshade Effect": hillshade
};

L.control.layers(baseMaps, overlayMaps, {
    collapsed: false
}).addTo(map);


const locations = [

    {
        name: "kaen at moni",
        title: "Matthew's Restobar",
        lat: 8.374474289395206,
        lng: 124.84661892187874,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3k2aDc0NGxvdG85aWlvM2dodnVscDN0YWtkNmg3MG5hcW44dXRjZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Crdyd3KhccSNa/giphy.gif"
    },

    {
        name: "laro, ano g?",
        title: "Dicklum Covered Court",
        lat: 8.374091463156846,
        lng: 124.84838873218175,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzVtM2R6dWNuY29mN3Y3NXZvbDM4Yjh3N2ZmYWRiZTM4cjhlNG1sYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/c9Qfvz8UEf9JOLFPbQ/giphy.gif"
    },

    {
        name: "jabee",
        title: "Jollibee",
        lat: 8.367421266462399,
        lng: 124.86532276962258,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjVlZmt1dng5b2ludTRncXIwMnV5NzJsNzk3aTJnZTIwNnExbjJuOCZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/xj5rjIisnIq6k/giphy.gif" 
    },

    {
        name: "lock in dawg",
        title: "Northern Bukidnon State University",
        lat: 8.360087089632167,
        lng: 124.86806468569931,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXppNDQxd3JuNHFsZTRxcno2emRicXRoZ2J0NDV0bTdjYWx4OGFsNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gz5oKhml2Rmwg/giphy.gif"
    },

    {
        name: "parcel boss",
        title: "J&T Express",
        lat: 8.374162738317318,
        lng: 124.84731557873019,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2V0cDA2Ymk5bTJqd3F6eGwxcnpxYTk4ZGl4MzExY3kyeXpwenlueSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/UtM8DmnahknE4/giphy.gif"
    },

    {
        name: "wow yorme",
        title: "RN Quino",
        lat: 8.374317949450047,
        lng: 124.84673433690021,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWF0M3d3aGxtNmFhand1a2diZ2owa3pneHphY2VoaXIzdXpleXp1bSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LNY2R3JpFku1CMbfkp/giphy.gif"
    },

    {
        name: "simba",
        title: "Church",
        lat: 8.374203999958624,
        lng: 124.84816631786818,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGp2Mjk2OXVjNnQ1MzJiMjZ4bnAycHNiMXJ6MHA1ZjFjNjJvdXowOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/PRQ6McRJQ4vnO/giphy.gif"
    },

    {
        name: "skwela mga bata",
        title: "Elementary School",
        lat: 8.373652534875294,
        lng: 124.84953262380719,
        img: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bTRwZWxzNXE3c3FqcjJicTdzdnEwdTc2a3Q0dzVzeDhrMm50MTBybCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/fhAwk4DnqNgw8/giphy.gif"
    },

    {
        name: "workworkwork",
        title: "Barangay Hall",
        lat: 8.373206905950958,
        lng: 124.84964710820157,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExN3lyOXU3NWg4cThtdGduenQ3MWY0Mm40cnFyb3NlYXdvcmpvd3hsdCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Wq4XuPC9gFzR6/giphy.gif" 
    },

    {
        name: "among hauz",
        title: "My Area",
        lat: 8.373,
        lng: 124.847,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcWRsaW8xb2x1MzJ3dWgzZXR5Mm5iamw0NGI5cHJraDI4NmxtbnR3aCZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/7vGoO4zmpqAYE/giphy.gif"
    }

];

locations.forEach(pin => {

    const marker = L.marker([
        pin.lat,
        pin.lng
    ]).addTo(map);

    const image = pin.img
        ? `<img src="${pin.img}" class="popup-image" alt="${pin.title}">`
        : `<p class="popup-no-image">No GIF added yet.</p>`;

    marker.bindPopup(`
        <div class="map-popup">

            <h3>${pin.title}</h3>

            <hr>

            <p>${pin.name}</p>

            ${image}

        </div>
    `);

});

setTimeout(() => {
    map.invalidateSize();
}, 300);
