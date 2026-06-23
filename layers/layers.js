var wms_layers = [];


        var lyr_Positron_0 = new ol.layer.Tile({
            'title': 'Positron',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://cartodb.com/basemaps/">Map tiles by CartoDB, under CC BY 3.0. Data by OpenStreetMap, under ODbL.</a>',
                url: 'https://a.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png'
            })
        });
var format_AdministrasiLumajangpolygon_1 = new ol.format.GeoJSON();
var features_AdministrasiLumajangpolygon_1 = format_AdministrasiLumajangpolygon_1.readFeatures(json_AdministrasiLumajangpolygon_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AdministrasiLumajangpolygon_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AdministrasiLumajangpolygon_1.addFeatures(features_AdministrasiLumajangpolygon_1);
var lyr_AdministrasiLumajangpolygon_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AdministrasiLumajangpolygon_1, 
                style: style_AdministrasiLumajangpolygon_1,
                popuplayertitle: 'Administrasi Lumajang polygon',
                interactive: true,
                title: '<img src="styles/legend/AdministrasiLumajangpolygon_1.png" /> Administrasi Lumajang polygon'
            });
var format_JaringanJalan_2 = new ol.format.GeoJSON();
var features_JaringanJalan_2 = format_JaringanJalan_2.readFeatures(json_JaringanJalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_2.addFeatures(features_JaringanJalan_2);
var lyr_JaringanJalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_2, 
                style: style_JaringanJalan_2,
                popuplayertitle: 'Jaringan Jalan',
                interactive: true,
                title: '<img src="styles/legend/JaringanJalan_2.png" /> Jaringan Jalan'
            });
var format_AreaTerlayani_3 = new ol.format.GeoJSON();
var features_AreaTerlayani_3 = format_AreaTerlayani_3.readFeatures(json_AreaTerlayani_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaTerlayani_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaTerlayani_3.addFeatures(features_AreaTerlayani_3);
var lyr_AreaTerlayani_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaTerlayani_3, 
                style: style_AreaTerlayani_3,
                popuplayertitle: 'Area Terlayani',
                interactive: true,
                title: '<img src="styles/legend/AreaTerlayani_3.png" /> Area Terlayani'
            });
var format_servicearea5000M_4 = new ol.format.GeoJSON();
var features_servicearea5000M_4 = format_servicearea5000M_4.readFeatures(json_servicearea5000M_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_servicearea5000M_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_servicearea5000M_4.addFeatures(features_servicearea5000M_4);
var lyr_servicearea5000M_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_servicearea5000M_4, 
                style: style_servicearea5000M_4,
                popuplayertitle: 'service area 5000M',
                interactive: true,
                title: '<img src="styles/legend/servicearea5000M_4.png" /> service area 5000M'
            });
var format_NodeRumahSakit_5 = new ol.format.GeoJSON();
var features_NodeRumahSakit_5 = format_NodeRumahSakit_5.readFeatures(json_NodeRumahSakit_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_NodeRumahSakit_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_NodeRumahSakit_5.addFeatures(features_NodeRumahSakit_5);
var lyr_NodeRumahSakit_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_NodeRumahSakit_5, 
                style: style_NodeRumahSakit_5,
                popuplayertitle: 'Node Rumah Sakit',
                interactive: true,
                title: '<img src="styles/legend/NodeRumahSakit_5.png" /> Node Rumah Sakit'
            });

lyr_Positron_0.setVisible(true);lyr_AdministrasiLumajangpolygon_1.setVisible(true);lyr_JaringanJalan_2.setVisible(true);lyr_AreaTerlayani_3.setVisible(true);lyr_servicearea5000M_4.setVisible(true);lyr_NodeRumahSakit_5.setVisible(true);
var layersList = [lyr_Positron_0,lyr_AdministrasiLumajangpolygon_1,lyr_JaringanJalan_2,lyr_AreaTerlayani_3,lyr_servicearea5000M_4,lyr_NodeRumahSakit_5];
lyr_AdministrasiLumajangpolygon_1.set('fieldAliases', {'KDPPUM': 'KDPPUM', 'NAMOBJ': 'NAMOBJ', 'REMARK': 'REMARK', 'KDPBPS': 'KDPBPS', 'FCODE': 'FCODE', 'LUASWH': 'LUASWH', 'UUPP': 'UUPP', 'SRS_ID': 'SRS_ID', 'LCODE': 'LCODE', 'METADATA': 'METADATA', 'KDEBPS': 'KDEBPS', 'KDEPUM': 'KDEPUM', 'KDCBPS': 'KDCBPS', 'KDCPUM': 'KDCPUM', 'KDBBPS': 'KDBBPS', 'KDBPUM': 'KDBPUM', 'WADMKD': 'WADMKD', 'WIADKD': 'WIADKD', 'WADMKC': 'WADMKC', 'WIADKC': 'WIADKC', 'WADMKK': 'WADMKK', 'WIADKK': 'WIADKK', 'WADMPR': 'WADMPR', 'WIADPR': 'WIADPR', 'TIPADM': 'TIPADM', 'SHAPE_Leng': 'SHAPE_Leng', 'SHAPE_Area': 'SHAPE_Area', });
lyr_JaringanJalan_2.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'old_name': 'old_name', 'informal': 'informal', 'maxweight': 'maxweight', 'level': 'level', 'waterway': 'waterway', 'wall': 'wall', 'structure': 'structure', 'ford': 'ford', 'footway': 'footway', 'lane_marki': 'lane_marki', 'covered': 'covered', 'flood_pron': 'flood_pron', 'religion': 'religion', 'alt_name': 'alt_name', 'trail_visi': 'trail_visi', 'mtb_scale': 'mtb_scale', 'tracktype': 'tracktype', 'layer': 'layer', 'bridge': 'bridge', 'motor_vehi': 'motor_vehi', 'junction': 'junction', 'noname': 'noname', 'service': 'service', 'check_date': 'check_date', 'oneway_mot': 'oneway_mot', 'motorcycle': 'motorcycle', 'import': 'import', 'incline': 'incline', 'motorcar': 'motorcar', 'maxspeed': 'maxspeed', 'horse': 'horse', 'width': 'width', 'smoothness': 'smoothness', 'name_etymo': 'name_etymo', 'name_ety_1': 'name_ety_1', 'tunnel': 'tunnel', 'name': 'name', 'surface': 'surface', 'ref': 'ref', 'oneway': 'oneway', 'lanes': 'lanes', 'foot': 'foot', 'bicycle': 'bicycle', 'access': 'access', 'highway': 'highway', });
lyr_AreaTerlayani_3.set('fieldAliases', {'L.Terlayan': 'L.Terlayan', 'L.Total': 'L.Total', 'P.Terlayan': 'P.Terlayan', });
lyr_servicearea5000M_4.set('fieldAliases', {'Id': 'Id', 'Rumah Saki': 'Rumah Saki', 'Alamat': 'Alamat', 'Jenis': 'Jenis', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'type': 'type', 'start': 'start', });
lyr_NodeRumahSakit_5.set('fieldAliases', {'Id': 'Id', 'Rumah Saki': 'Rumah Saki', 'Alamat': 'Alamat', 'Jenis': 'Jenis', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Foto': 'Foto', });
lyr_AdministrasiLumajangpolygon_1.set('fieldImages', {'KDPPUM': 'TextEdit', 'NAMOBJ': 'TextEdit', 'REMARK': 'TextEdit', 'KDPBPS': 'TextEdit', 'FCODE': 'TextEdit', 'LUASWH': 'TextEdit', 'UUPP': 'TextEdit', 'SRS_ID': 'TextEdit', 'LCODE': 'TextEdit', 'METADATA': 'TextEdit', 'KDEBPS': 'TextEdit', 'KDEPUM': 'TextEdit', 'KDCBPS': 'TextEdit', 'KDCPUM': 'TextEdit', 'KDBBPS': 'TextEdit', 'KDBPUM': 'TextEdit', 'WADMKD': 'TextEdit', 'WIADKD': 'TextEdit', 'WADMKC': 'TextEdit', 'WIADKC': 'TextEdit', 'WADMKK': 'TextEdit', 'WIADKK': 'TextEdit', 'WADMPR': 'TextEdit', 'WIADPR': 'TextEdit', 'TIPADM': 'TextEdit', 'SHAPE_Leng': 'TextEdit', 'SHAPE_Area': 'TextEdit', });
lyr_JaringanJalan_2.set('fieldImages', {'fid': 'TextEdit', 'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'old_name': 'TextEdit', 'informal': 'TextEdit', 'maxweight': 'TextEdit', 'level': 'TextEdit', 'waterway': 'TextEdit', 'wall': 'TextEdit', 'structure': 'TextEdit', 'ford': 'TextEdit', 'footway': 'TextEdit', 'lane_marki': 'TextEdit', 'covered': 'TextEdit', 'flood_pron': 'TextEdit', 'religion': 'TextEdit', 'alt_name': 'TextEdit', 'trail_visi': 'TextEdit', 'mtb_scale': 'TextEdit', 'tracktype': 'TextEdit', 'layer': 'TextEdit', 'bridge': 'TextEdit', 'motor_vehi': 'TextEdit', 'junction': 'TextEdit', 'noname': 'TextEdit', 'service': 'TextEdit', 'check_date': 'TextEdit', 'oneway_mot': 'TextEdit', 'motorcycle': 'TextEdit', 'import': 'TextEdit', 'incline': 'TextEdit', 'motorcar': 'TextEdit', 'maxspeed': 'TextEdit', 'horse': 'TextEdit', 'width': 'TextEdit', 'smoothness': 'TextEdit', 'name_etymo': 'TextEdit', 'name_ety_1': 'TextEdit', 'tunnel': 'TextEdit', 'name': 'TextEdit', 'surface': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'lanes': 'TextEdit', 'foot': 'TextEdit', 'bicycle': 'TextEdit', 'access': 'TextEdit', 'highway': 'TextEdit', });
lyr_AreaTerlayani_3.set('fieldImages', {'L.Terlayan': '', 'L.Total': '', 'P.Terlayan': '', });
lyr_servicearea5000M_4.set('fieldImages', {'Id': 'TextEdit', 'Rumah Saki': 'TextEdit', 'Alamat': 'TextEdit', 'Jenis': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'type': 'TextEdit', 'start': 'TextEdit', });
lyr_NodeRumahSakit_5.set('fieldImages', {'Id': 'TextEdit', 'Rumah Saki': 'TextEdit', 'Alamat': 'TextEdit', 'Jenis': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Foto': 'TextEdit', });
lyr_AdministrasiLumajangpolygon_1.set('fieldLabels', {'KDPPUM': 'no label', 'NAMOBJ': 'no label', 'REMARK': 'no label', 'KDPBPS': 'no label', 'FCODE': 'no label', 'LUASWH': 'no label', 'UUPP': 'no label', 'SRS_ID': 'no label', 'LCODE': 'no label', 'METADATA': 'no label', 'KDEBPS': 'no label', 'KDEPUM': 'no label', 'KDCBPS': 'no label', 'KDCPUM': 'no label', 'KDBBPS': 'no label', 'KDBPUM': 'no label', 'WADMKD': 'no label', 'WIADKD': 'no label', 'WADMKC': 'no label', 'WIADKC': 'no label', 'WADMKK': 'no label', 'WIADKK': 'no label', 'WADMPR': 'no label', 'WIADPR': 'no label', 'TIPADM': 'no label', 'SHAPE_Leng': 'no label', 'SHAPE_Area': 'no label', });
lyr_JaringanJalan_2.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'old_name': 'no label', 'informal': 'no label', 'maxweight': 'no label', 'level': 'no label', 'waterway': 'no label', 'wall': 'no label', 'structure': 'no label', 'ford': 'no label', 'footway': 'no label', 'lane_marki': 'no label', 'covered': 'no label', 'flood_pron': 'no label', 'religion': 'no label', 'alt_name': 'no label', 'trail_visi': 'no label', 'mtb_scale': 'no label', 'tracktype': 'no label', 'layer': 'no label', 'bridge': 'no label', 'motor_vehi': 'no label', 'junction': 'no label', 'noname': 'no label', 'service': 'no label', 'check_date': 'no label', 'oneway_mot': 'no label', 'motorcycle': 'no label', 'import': 'no label', 'incline': 'no label', 'motorcar': 'no label', 'maxspeed': 'no label', 'horse': 'no label', 'width': 'no label', 'smoothness': 'no label', 'name_etymo': 'no label', 'name_ety_1': 'no label', 'tunnel': 'no label', 'name': 'no label', 'surface': 'no label', 'ref': 'no label', 'oneway': 'no label', 'lanes': 'no label', 'foot': 'no label', 'bicycle': 'no label', 'access': 'no label', 'highway': 'no label', });
lyr_AreaTerlayani_3.set('fieldLabels', {'L.Terlayan': 'inline label - visible with data', 'L.Total': 'inline label - visible with data', 'P.Terlayan': 'inline label - visible with data', });
lyr_servicearea5000M_4.set('fieldLabels', {'Id': 'no label', 'Rumah Saki': 'no label', 'Alamat': 'no label', 'Jenis': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'type': 'no label', 'start': 'no label', });
lyr_NodeRumahSakit_5.set('fieldLabels', {'Id': 'no label', 'Rumah Saki': 'inline label - visible with data', 'Alamat': 'inline label - visible with data', 'Jenis': 'inline label - visible with data', 'Latitude': 'inline label - visible with data', 'Longitude': 'inline label - visible with data', 'Foto': 'inline label - visible with data', });
lyr_NodeRumahSakit_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});