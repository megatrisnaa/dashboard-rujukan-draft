export const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const trends = months.map((month, i) => ({ month, dirujuk: [17.8,19.2,18.9,20.4,19.8,21.2,20.5,22.3,21.8,22.8,23.1,24][i], pelayanan: [85,86.2,88,87.2,89,90.1,89.3,91,90.2,92,91.5,92.4][i], durasi: [27.2,26.4,26.8,25.9,25.1,25.5,24.8,24.9,24.1,24.5,24.2,24.4][i], perpindahan: [1.9,1.8,1.9,1.7,1.8,1.7,1.6,1.7,1.6,1.5,1.6,1.6][i] }));
export const diagnoses = [
 ['Hipertensi esensial','I10',18420], ['Diabetes melitus tipe 2','E11',15360], ['Penyakit jantung iskemik','I25',12840], ['Gagal ginjal kronis','N18',10260], ['Stroke','I63',8940], ['Tuberkulosis paru','A15',7620], ['Penyakit paru obstruktif kronis','J44',6480], ['Gagal jantung','I50',5340], ['Katarak senilis','H25',4620], ['Asma','J45',3840],
] as const;
export const facilities = [
 {name:'RSUP Dr. Hasan Sadikin',region:'Jawa Barat',sent:12480,received:11232,served:10446,duration:23.2,moves:1.4},
 {name:'RSUP Dr. Cipto Mangunkusumo',region:'DKI Jakarta',sent:11840,received:10656,served:10123,duration:24.1,moves:1.5},
 {name:'RSUP Dr. Sardjito',region:'DI Yogyakarta',sent:10260,received:9234,served:8772,duration:22.8,moves:1.3},
 {name:'RSUD Dr. Soetomo',region:'Jawa Timur',sent:9840,received:8856,served:8148,duration:27.6,moves:2.2},
 {name:'RSUP Dr. Kariadi',region:'Jawa Tengah',sent:8920,received:8028,served:7386,duration:25.8,moves:1.8},
];
export const fmt = (n:number) => new Intl.NumberFormat('id-ID').format(n);
