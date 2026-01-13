// 1. Inisialisasi Variabel Global
var suhu_dht22_titik1 = "0";
var suhu_dht22_titik2 = "0";
var suhu_dht22_titik3 = "0";
var suhu_dht22_titik4 = "0";

var kelembaban_dht22_titik1 = "0";
var kelembaban_dht22_titik2 = "0";
var kelembaban_dht22_titik3 = "0";
var kelembaban_dht22_titik4 = "0";

// 2. Fungsi Fetch Data dari ThingSpeak
function fetchData() {
    // Titik 1
    fetch("https://api.thingspeak.com/channels/3223122/feeds/last.json?timezone=Asia%2FJakarta&api_key=NA1SIQL3QD3X4R01")
        .then(response => response.json())
        .then(data => {
            suhu_dht22_titik1 = parseFloat(data.field4).toFixed(2);
            kelembaban_dht22_titik1 = parseFloat(data.field3).toFixed(2);
        }).catch(err => console.error("Error Titik 1:", err));

    // Titik 2
    fetch("https://api.thingspeak.com/channels/3223124/feeds/last.json?timezone=Asia%2FJakarta&api_key=3LPBUSBYXXXWUUHH")
        .then(response => response.json())
        .then(data => {
            suhu_dht22_titik2 = parseFloat(data.field4).toFixed(2);
            kelembaban_dht22_titik2 = parseFloat(data.field3).toFixed(2);
        }).catch(err => console.error("Error Titik 2:", err));

    // Titik 3
    fetch("https://api.thingspeak.com/channels/3223125/feeds/last.json?timezone=Asia%2FJakarta&api_key=HNTK5GOUF40DH4PK")
        .then(response => response.json())
        .then(data => {
            suhu_dht22_titik3 = parseFloat(data.field4).toFixed(2);
            kelembaban_dht22_titik3 = parseFloat(data.field3).toFixed(2);
        }).catch(err => console.error("Error Titik 3:", err));

    // Titik 4
    fetch("https://api.thingspeak.com/channels/3223127/feeds/last.json?timezone=Asia%2FJakarta&api_key=LQWNT772ODADJQFY")
        .then(response => response.json())
        .then(data => {
            suhu_dht22_titik4 = parseFloat(data.field4).toFixed(2);
            kelembaban_dht22_titik4 = parseFloat(data.field3).toFixed(2);
        }).catch(err => console.error("Error Titik 4:", err));
}

// Jalankan fetch pertama kali dan set interval setiap 5 detik
fetchData();
setInterval(fetchData, 5000);

// 3. Struktur GeoJSON (Variabel Utama)
var json_Radius_Pemantauan_5 = {
    "type": "FeatureCollection",
    "name": "Radius_Pemantauan_5",
    "features": [
        {
            "type": "Feature",
            "properties": {
                "NAMOBJ": "Titik 1",
                "Suhu": suhu_dht22_titik1,
                "Kelembapan": kelembaban_dht22_titik1,
                "Foto": "TA SIG/Foto/1.jpeg"
            },
            "geometry": {
                "type": "MultiPolygon",
                "coordinates": [[[[108.23620631327739, -7.21964799191012], [108.2345152749093, -7.230823942945466], [108.22944863278937, -7.240931099686305], [108.2215021031869, -7.248980070495012], [108.21145343199743, -7.254182842666457], [108.20028630830619, -7.256029966082327], [108.18909405289963, -7.254340485865381], [108.17897251751312, -7.249279711354831], [108.17091270923505, -7.241343060513207], [108.16570369175882, -7.231307551427172], [108.1638553034648, -7.220155694847893], [108.16554827319535, -7.208979256161037], [108.17061660763177, -7.198872331254916], [108.17856394409746, -7.19082422321445], [108.18861222850202, -7.185622615196802], [108.19977791949844, -7.183776512652933], [108.21096824354134, -7.185466480521408], [108.22108808661119, -7.190527023196694], [108.22914708802715, -7.198462811269724], [108.23435649228915, -7.208497156202293], [108.23620631327739, -7.21964799191012]]]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "NAMOBJ": "Titik 2",
                "Suhu": suhu_dht22_titik2,
                "Kelembapan": kelembaban_dht22_titik2,
                "Foto": "TA SIG/Foto/2.jpeg"
            },
            "geometry": {
                "type": "MultiPolygon",
                "coordinates": [[[[108.54801311439093, -7.211844346319086], [108.54633023628084, -7.223017873330397], [108.54127217469389, -7.23312524228864], [108.53333379734805, -7.241177047505118], [108.52329204103175, -7.246384999197362], [108.51212990861185, -7.248239134121162], [108.50094022828786, -7.246557800789363], [108.49081860259025, -7.241505500561558], [108.4827560560851, -7.23357681515602], [108.47754193161388, -7.223547982576839], [108.47568657680391, -7.212400866155392], [108.47737140642668, -7.201226777554034], [108.48243122110587, -7.191119593121204], [108.4903704835019, -7.183068648063434], [108.50041191876673, -7.177861903611999], [108.51157264666382, -7.176008861885994], [108.52276037547388, -7.177690756807883], [108.53288024807905, -7.182742872509724], [108.54094190953512, -7.190670697756162], [108.5461563550587, -7.200698323094849], [108.54801311439093, -7.211844346319086]]]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "NAMOBJ": "Titik 3",
                "Suhu": suhu_dht22_titik3,
                "Kelembapan": kelembaban_dht22_titik3,
                "Foto": "TA SIG/Foto/3.jpeg"
            },
            "geometry": {
                "type": "MultiPolygon",
                "coordinates": [[[[108.5573752762233, -7.454547057552473], [108.55569465300334, -7.46572084832657], [108.5506367364078, -7.475829449399234], [108.54269637438406, -7.483883331344964], [108.53265069739002, -7.489093996945074], [108.52148309667737, -7.490951213710782], [108.51028694377108, -7.489273026828738], [108.5001584832069, -7.484223630574935], [108.4920894141722, -7.476297325537665], [108.48686971857784, -7.466270120867184], [108.48501028478371, -7.455123724131851], [108.48669291878856, -7.443949378198045], [108.49175262771926, -7.433840983688741], [108.49969387901739, -7.425787991129544], [108.50973920255188, -7.420578558023899], [108.52090534208015, -7.418722446089443], [108.53209948420026, -7.420401188131231], [108.54222615242911, -7.425450377821113], [108.55029433219057, -7.433375793471458], [108.55551438124537, -7.443401765647801], [108.5573752762233, -7.454547057552473]]]]
            }
        },
        {
            "type": "Feature",
            "properties": {
                "NAMOBJ": "Titik 4",
                "Suhu": suhu_dht22_titik4,
                "Kelembapan": kelembaban_dht22_titik4,
                "Foto": "TA SIG/Foto/4.jpeg"
            },
            "geometry": {
                "type": "MultiPolygon",
                "coordinates": [[[[108.73493603471208, -7.420677292253322], [108.73325996290619, -7.43184952607135], [108.72820713365053, -7.441958014719999], [108.7202718926482, -7.450013244019362], [108.71023086277997, -7.455226585594409], [108.69906697447752, -7.457087541955979], [108.68787323257679, -7.455413786553652], [108.67774564620836, -7.450369073747466], [108.6696758332524, -7.442447241436036], [108.66445385473902, -7.432423860218199], [108.66259082842158, -7.421280266456435], [108.66426891524776, -7.410107434323265], [108.66932356684879, -7.399999122390732], [108.67725974144764, -7.391944777339478], [108.68730045956093, -7.38673268979201], [108.6984629098362, -7.384872878241422], [108.70965463671534, -7.386547231958949], [108.71978040073819, -7.391591768048445], [108.72784928009874, -7.39951271611136], [108.73307157036804, -7.409534843301935], [108.73493603471208, -7.420677292253322]]]]
            }
        }
    ]
};

// 4. Fungsi untuk mengupdate properti dalam GeoJSON
function updateGeoJSON() {
    // Update Suhu
    json_Radius_Pemantauan_5.features[0].properties.Suhu = suhu_dht22_titik1;
    json_Radius_Pemantauan_5.features[1].properties.Suhu = suhu_dht22_titik2;
    json_Radius_Pemantauan_5.features[2].properties.Suhu = suhu_dht22_titik3;
    json_Radius_Pemantauan_5.features[3].properties.Suhu = suhu_dht22_titik4;

    // Update Kelembaban
    json_Radius_Pemantauan_5.features[0].properties.Kelembaban = kelembaban_dht22_titik1;
    json_Radius_Pemantauan_5.features[1].properties.Kelembaban = kelembaban_dht22_titik2;
    json_Radius_Pemantauan_5.features[2].properties.Kelembaban = kelembaban_dht22_titik3;
    json_Radius_Pemantauan_5.features[3].properties.Kelembaban = kelembaban_dht22_titik4;
}

// 5. Fungsi Log untuk memantau perubahan
function logJson() {
    updateGeoJSON();
    console.log("=== Update Realtime ===");
    console.log("Titik 1 Suhu:", json_Radius_Pemantauan_5.features[0].properties.Suhu);
    console.log("Titik 4 Suhu:", json_Radius_Pemantauan_5.features[3].properties.Suhu);
    console.log("=======================");
}

setInterval(logJson, 5000);