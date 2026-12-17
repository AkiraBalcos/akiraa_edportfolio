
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
        maxNativeZoom: 17,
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



openStreetMap.addTo(map);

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
        lat: 8.37487186066933,
        lng: 124.84611108641357,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3k2aDc0NGxvdG85aWlvM2dodnVscDN0YWtkNmg3MG5hcW44dXRjZiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Crdyd3KhccSNa/giphy.gif"
    },

    {
        name: "laro, ano g?",
        title: "Dicklum Covered Court",
        lat: 8.374130878862074,
        lng: 124.84842882141974,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExZzVtM2R6dWNuY29mN3Y3NXZvbDM4Yjh3N2ZmYWRiZTM4cjhlNG1sYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/c9Qfvz8UEf9JOLFPbQ/giphy.gif"
    },

    {
        name: "jabee",
        title: "Jollibee",
        lat: 8.367453242438257,
        lng: 124.86530306626906,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcjVlZmt1dng5b2ludTRncXIwMnV5NzJsNzk3aTJnZTIwNnExbjJuOCZlcD12MV9naWZzX3JlbGF0ZWQmY3Q9Zw/xj5rjIisnIq6k/giphy.gif"
    },

    {
        name: "lock in dawg",
        title: "Northern Bukidnon State College",
        lat: 8.360167621240228,
        lng: 124.86807525346833,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExdXppNDQxd3JuNHFsZTRxcno2emRicXRoZ2J0NDV0bTdjYWx4OGFsNCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/gz5oKhml2Rmwg/giphy.gif"
    },

    {
        name: "parcel boss",
        title: "JnT Express",
        lat: 8.374045789628605,
        lng: 124.8472963962931,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2V0cDA2Ymk5bTJqd3F6eGwxcnpxYTk4ZGl4MzExY3kyeXpwenlueSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/UtM8DmnahknE4/giphy.gif"
    },

    {
        name: "wow yorme",
        title: "RN Quino Enterprises",
        lat: 8.374326534503723,
        lng: 124.84673482951997,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaWF0M3d3aGxtNmFhand1a2diZ2owa3pneHphY2VoaXIzdXpleXp1bSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/LNY2R3JpFku1CMbfkp/giphy.gif"
    },

    {
        name: "simba",
        title: "Iglesia Filipina Independiente",
        lat: 8.374217191789237,
        lng: 124.84813874638495,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMGp2Mjk2OXVjNnQ1MzJiMjZ4bnAycHNiMXJ6MHA1ZjFjNjJvdXowOCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/PRQ6McRJQ4vnO/giphy.gif"
    },

    {
        name: "skwela mga bata",
        title: "Dicklum Elementary School",
        lat: 8.373679343373656,
        lng: 124.8494829221078,
        img: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bTRwZWxzNXE3c3FqcjJicTdzdnEwdTc2a3Q0dzVzeDhrMm50MTBybCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/fhAwk4DnqNgw8/giphy.gif"
    },

    {
        name: "workworkwork",
        title: "Dicklum Barangay Hall",
        lat: 8.37327696697576,
        lng: 124.84965154743047,
        img: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExN3lyOXU3NWg4cThtdGduenQ3MWY0Mm40cnFyb3NlYXdvcmpvd3hsdCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Wq4XuPC9gFzR6/giphy.gif"
    },

    {
        name: "among hauz",
        title: "My Area",
        lat: 8.373410722019905,
        lng: 124.84700468066285,
        img: "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3bTRwZWxzNXE3c3FqcjJicTdzdnEwdTc2a3Q0dzVzeDhrMm50MTBybCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/7vGoO4zmpqAYE/giphy.gif"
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
