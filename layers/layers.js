ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32628").setExtent([-276260.122596, 1470710.763381, 1096076.884372, 2165525.147207]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var lyr_S2_Juil_Aout2024_moyenne_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'S2_Juil_Aout2024_moyenne<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/S2_Juil_Aout2024_moyenne_1.png",
            attributions: ' ',
            projection: 'EPSG:32628',
            alwaysInRange: true,
            imageExtent: [386620.000000, 1804480.000000, 430140.000000, 1820960.000000]
        })
    });
var lyr_S2AOUT_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'S2AOUT<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/S2AOUT_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-1788031.907388, 1841655.673238, -1742594.049966, 1859133.830395]
        })
    });
var lyr_ndviA_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'ndviA<br />\
    <img src="styles/legend/ndviA_3_0.png" /> -0,0684<br />\
    <img src="styles/legend/ndviA_3_1.png" /> -0,0032<br />\
    <img src="styles/legend/ndviA_3_2.png" /> 0,0619<br />\
    <img src="styles/legend/ndviA_3_3.png" /> 0,1271<br />\
    <img src="styles/legend/ndviA_3_4.png" /> 0,1922<br />\
    <img src="styles/legend/ndviA_3_5.png" /> 0,2574<br />\
    <img src="styles/legend/ndviA_3_6.png" /> 0,3225<br />\
    <img src="styles/legend/ndviA_3_7.png" /> 0,3827<br />\
    <img src="styles/legend/ndviA_3_8.png" /> 0,4328<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ndviA_3.png",
            attributions: ' ',
            projection: 'EPSG:32628',
            alwaysInRange: true,
            imageExtent: [386620.000000, 1804480.000000, 430140.000000, 1820960.000000]
        })
    });

lyr_GoogleSatellite_0.setVisible(true);lyr_S2_Juil_Aout2024_moyenne_1.setVisible(true);lyr_S2AOUT_2.setVisible(true);lyr_ndviA_3.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_S2_Juil_Aout2024_moyenne_1,lyr_S2AOUT_2,lyr_ndviA_3];
