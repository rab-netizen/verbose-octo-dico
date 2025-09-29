var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

    var projection_2020CS20m_1 = ol.proj.get('EPSG:3857');
    var projectionExtent_2020CS20m_1 = projection_2020CS20m_1.getExtent();
    var size_2020CS20m_1 = ol.extent.getWidth(projectionExtent_2020CS20m_1) / 256;
    var resolutions_2020CS20m_1 = new Array(14);
    var matrixIds_2020CS20m_1 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_2020CS20m_1[z] = size_2020CS20m_1 / Math.pow(2, z);
        matrixIds_2020CS20m_1[z] = z;
    }
    var lyr_2020CS20m_1 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://gis.ardswc.gov.tw/wmts/",
                                attributions: ' ',
                                "layer": "2020CS地圖(20m)",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/jpg',
              projection: projection_2020CS20m_1,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_2020CS20m_1),
                resolutions: resolutions_2020CS20m_1,
                matrixIds: matrixIds_2020CS20m_1
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: '2020CS地圖(20m)',
                            opacity: 1.0,
                            
                            
                          });

    var projection_2020HOST20m_2 = ol.proj.get('EPSG:3857');
    var projectionExtent_2020HOST20m_2 = projection_2020HOST20m_2.getExtent();
    var size_2020HOST20m_2 = ol.extent.getWidth(projectionExtent_2020HOST20m_2) / 256;
    var resolutions_2020HOST20m_2 = new Array(14);
    var matrixIds_2020HOST20m_2 = new Array(14);
    for (var z = 0; z < 14; ++z) {
        // generate resolutions and matrixIds arrays for this WMTS
        resolutions_2020HOST20m_2[z] = size_2020HOST20m_2 / Math.pow(2, z);
        matrixIds_2020HOST20m_2[z] = z;
    }
    var lyr_2020HOST20m_2 = new ol.layer.Tile({
                            source: new ol.source.WMTS(({
                                url: "https://gis.ardswc.gov.tw/wmts/",
                                attributions: ' ',
                                "layer": "2020HOST地圖(20m)",
                                "TILED": "true",
             matrixSet: 'EPSG:3857',
             format: 'image/jpg',
              projection: projection_2020HOST20m_2,
              tileGrid: new ol.tilegrid.WMTS({
                origin: ol.extent.getTopLeft(projectionExtent_2020HOST20m_2),
                resolutions: resolutions_2020HOST20m_2,
                matrixIds: matrixIds_2020HOST20m_2
              }),
              style: 'default',
              wrapX: true,
                                "VERSION": "1.0.0",
                            })),
                            title: '2020HOST地圖(20m)',
                            opacity: 1.0,
                            
                            
                          });
var format__3 = new ol.format.GeoJSON();
var features__3 = format__3.readFeatures(json__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource__3.addFeatures(features__3);
var lyr__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource__3, 
                style: style__3,
                popuplayertitle: '五峰鄉',
                interactive: true,
    title: '五峰鄉<br />\
    <img src="styles/legend/_3_0.png" /> <br />\
    <img src="styles/legend/_3_1.png" /> <br />\
    <img src="styles/legend/_3_2.png" /> <br />\
    <img src="styles/legend/_3_3.png" /> <br />\
    <img src="styles/legend/_3_4.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_2020CS20m_1.setVisible(true);lyr_2020HOST20m_2.setVisible(true);lyr__3.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_2020CS20m_1,lyr_2020HOST20m_2,lyr__3];
lyr__3.set('fieldAliases', {'經度': '經度', '緯度': '緯度', 'Category': 'Category', '露營場名稱': '露營場名稱', 'field_5': 'field_5', '分數': '分數', '排名': '排名', });
lyr__3.set('fieldImages', {'經度': 'TextEdit', '緯度': 'TextEdit', 'Category': 'Range', '露營場名稱': 'TextEdit', 'field_5': '', '分數': '', '排名': '', });
lyr__3.set('fieldLabels', {'經度': 'inline label - always visible', '緯度': 'inline label - always visible', 'Category': 'inline label - always visible', '露營場名稱': 'inline label - always visible', 'field_5': 'inline label - always visible', '分數': 'inline label - always visible', '排名': 'inline label - always visible', });
lyr__3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});