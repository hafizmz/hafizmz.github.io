# Content for hafizmz.github.io profile pages.
# Edit this file, then run:  python3 _src/build.py <output-folder>

SITE = {
    "name": "Hafiz Mohd Zin",
    "brand": "RTI² Research",
    "tagline": "Radiotherapy Imaging & Instrumentation",
    "title_line": "Associate Professor of Medical Physics",
    "email": "hafiz.zin@physics.org",
    "office": "Tun Abdullah Ahmad Badawi Cancer Centre, Universiti Sains Malaysia, Bertam, Kepala Batas, Penang, Malaysia",
    "scholar": "https://scholar.google.com/citations?user=lRWyM6EAAAAJ",
    "orcid": "https://orcid.org/0000-0002-5679-7210",
    "linkedin": "https://www.linkedin.com/in/hafiz-m-zin-2336ba30/",
    "github": "https://github.com/hafizmz",
    "instagram": "https://www.instagram.com/lifeandscience.travels/",
    "updated": "December 2026",
    "url": "https://hafizmz.github.io/",
}

ROLES = [
    "Medical physicist, Oncology & Radiotherapy Unit, Tun Abdullah Ahmad Badawi Cancer Centre",
    "Head, Department of Biomedical Imaging, Tun Abdullah Ahmad Badawi Cancer Centre, Universiti Sains Malaysia",
    "President, Malaysian Association of Medical Physics (MAMP)",
    "Editor-in-Chief, <em>Physics and Technology in Medicine</em>",
]

INTRO = "Working where radiotherapy, imaging and instrumentation meet, improving targeted radiation therapy for cancer patients."

BIO = [
    "Hafiz studied medical physics at Universiti Sains Malaysia, then completed his PhD in radiotherapy physics at the Joint Department of Physics of the Institute of Cancer Research and the Royal Marsden Hospital, London. There he contributed to developing prototype CMOS image sensors for real-time radiotherapy verification, within MI-3, an EPSRC-funded consortium spanning UCL and the Rutherford Appleton Laboratory.",
    "In 2012 he returned to Malaysia to join USM, where he set up the quality assurance programme for its image-guided IMRT linac. He was Deputy Director (Academic & International) from 2019 to 2022, became Associate Professor in 2023, and has led the Department of Biomedical Imaging since 2024.",
    "His main research interest is to make targeted radiotherapy more precise, using better image guidance and real-time tracking. Beyond the research he serves the profession nationally and internationally, and contributes to relevant outreach programmes.",
]

COLLABORATORS = [
    "International Atomic Energy Agency (IAEA)", "Osaka University", "Universitas Indonesia", "Universiti Malaya", "Universiti Teknologi MARA (UiTM)",
]

MAMP = "As President, Hafiz leads MAMP's 2026 strategic roadmap, which sets out to move the association for sustainability from individuals' efforts to working systems. Its three priorities are stronger governance with a digitised, sustainable secretariat; closer engagement with stakeholders, from a national expertise database to a path towards professional certification; and a more united community across public, private, academic and East Malaysian medical physicists."

SERVICE = [
    ("Malaysian Association of Medical Physics", "President"),
    ("<em>Physics and Technology in Medicine</em>", "Editor-in-Chief (2024–present); Section Editor (2020–2023)"),
    ("<em>Heliyon</em> Physics, Cell Press", "Associate Editor, medical physics (2024–2026)"),
    ("<em>Journal of Biomedical &amp; Clinical Sciences</em>", "Editorial board (2018–present)"),
]

# ---------------------------------------------------------------- research
# key: slug used in the URL /research/<slug>/
PROJECTS = [
    {
        "slug": "log-file-qa",
        "title": "Real-time verification with linac log data",
        "short": "Using the treatment machine's own log data for real-time and phantom-less patient-specific quality assurance.",
        "fig": "log",
        "alt": "Illustration: multileaf collimator leaves and a recorded machine trace being compared",
        "body": [
            "Every digital linear accelerator records what it actually delivers: leaf positions, gantry angle and dose, many times a second. This work started with high-speed CMOS sensors for real-time VMAT verification during Hafiz's PhD, and continues with methods that use the machine's log data to check treatments as they are delivered.",
            "We have validated log-data methods for patient-specific QA of IMRT and VMAT, characterised detector arrays against log data, and developed the SafeRT software for safe treatment delivery. Current PhD projects extend this to motion-adapted radiotherapy and phantom-less QA.",
        ],
        "papers": ["zin2013", "uwais2023", "chuah2025"],
        "people": ["Fatima Adel Jibri U'wais (PhD)", "Mohd Haris Ridzuan Ooi Abdullah (PhD)", "Chuah Kai Wei (MSc, 2025)", "Nur Shaheera Midi (MSc, 2017)", "Kasmayanti Sakaria (MSc, 2019)"],
        "partners": "Universiti Malaya",
        "code": [("gamma", "https://github.com/hafizmz/gamma")],
    },
    {
        "slug": "dosimetry-audit",
        "title": "Dosimetry audit",
        "short": "End-to-end and remote audits that check whether radiotherapy centres deliver the dose they plan.",
        "fig": "audit",
        "alt": "Illustration: a head phantom with a dosimeter insert and a checkmark",
        "body": [
            "Independent dosimetry audits catch errors that a centre's own checks can miss. A level III (end-to-end) audit sends a phantom through the whole treatment chain, from CT scan and planning to delivery.",
            "We built an anthropomorphic phantom with a bespoke PRESAGE® insert for 3D end-to-end audit and tested the dosimeter's stability over the audit timescale. We are also developing remote audits that use virtual linac log data, and contribute to multicentre studies of IMRT practice and plan quality in Malaysia.",
        ],
        "papers": ["mohyedin2024", "mohyedin2025", "hizam2019", "hizam2021"],
        "people": [],
        "partners": "UiTM; Universiti Malaya",
        "code": [],
    },
    {
        "slug": "3d-dosimetry",
        "title": "3D dosimetry and optical CT",
        "short": "Measuring dose in three dimensions with PRESAGE® dosimeters, read out by in-house optical CT scanners, for photon and proton beams.",
        "fig": "oct",
        "alt": "Illustration: a cylindrical dosimeter between a light source and a camera, with a dose distribution inside",
        "body": [
            "Modern radiotherapy shapes dose in three dimensions, but most measurements still sample it at points or in planes. PRESAGE® is a solid radiochromic polymer that changes colour where it absorbs dose, so a whole 3D dose distribution can be recorded in one dosimeter and read out optically.",
            "We built optical computed tomography (OCT) systems around CMOS image sensors to read these dosimeters quickly and at low cost, and used them to verify stereotactic radiosurgery and other complex treatments. Current work extends the method to proton beams, comparing PRESAGE results against radiochromic film and treatment-planning calculations.",
        ],
        "papers": ["rosli2018", "zin2022", "mohyedin2022rev", "mohyedin2022oct"],
        "people": ["Nurul Farah Rosli (MSc, 2017)"],
        "partners": "UiTM; Osaka University (proton beams)",
        "code": [],
    },
    {
        "slug": "surface-imaging-dibh",
        "title": "Surface imaging for breath-hold breast radiotherapy",
        "short": "Low-cost time-of-flight (ToF) and CMOS cameras that monitor the patient's surface during deep inspiration breath-hold, to keep the heart out of the beam.",
        "fig": "tof",
        "alt": "Illustration: a camera above a patient's chest measuring the surface, with a breathing trace",
        "body": [
            "In left-sided breast cancer, treating while the patient holds a deep breath moves the heart away from the radiation field. The breath-hold must be reproducible, and commercial surface-guidance systems are expensive for many centres.",
            "We characterise time-of-flight (ToF) cameras and hybrid ToF–CMOS systems for monitoring deep inspiration breath-hold radiotherapy (DIBH-RT), and have taken the technique into clinical use. A USM transdisciplinary programme (RUTrans, 2024–2027), led by Hafiz, now combines ToF–CMOS image guidance with AI-driven treatment planning to reduce radiation side effects in breast cancer.",
        ],
        "papers": ["abubakar2020", "abubakar2023pesm", "abubakar2024rev", "abubakar2024vdibh"],
        "people": ["Nur Aqila Mazlan (PhD)", "Habib Saad (PhD)", "Auwal Abubakar (PhD, 2022)", "Lim Siew Yong (PhD, 2022)"],
        "partners": "Oncology & Radiotherapy Unit, PKTAAB",
        "code": [],
    },
    {
        "slug": "igrt",
        "title": "Cone-beam CT image guidance and margins",
        "short": "Using cone-beam CT data to quantify set-up errors, calculate safety margins and optimise image-guided radiotherapy protocols.",
        "fig": "cbct",
        "alt": "Illustration: a cone-beam CT gantry around a patient, with set-up error axes",
        "body": [
            "Image-guided radiotherapy (IGRT) corrects the patient's position before each treatment, but how often to image, what tolerances to apply and how large the planning margins should be all depend on local data.",
            "We developed an automated algorithm that extracts set-up errors from cone-beam CT logs and calculates population margins and offline correction protocols, and we compare CBCT-based approaches for breath-hold treatments. A national survey of IGRT practice in Malaysian radiotherapy centres is in preparation.",
        ],
        "papers": ["abubakar2021", "abubakar2023rpc"],
        "people": ["Habib Saad (PhD)", "Auwal Abubakar (PhD, 2022)", "Nada Alia M. Zamri (MSc, 2019)"],
        "partners": "Radiotherapy centres across Malaysia (IGRT survey)",
        "code": [("IGRTmargins", "https://github.com/hafizmz/IGRTmargins")],
    },
]

FACILITIES = [
    "Clinical linear accelerators with cone-beam CT, and CT simulation, at the Tun Abdullah Ahmad Badawi Cancer Centre",
    "In-house optical CT scanners for 3D gel and polymer dosimetry",
    "Time-of-flight and CMOS camera systems for surface imaging",
    "2D detector arrays and linac log-data analysis tools for patient-specific QA",
]

# ---------------------------------------------------------------- publications
# topic: dos (dosimetry), img (imaging & IGRT), qa (verification & QA), prof (profession & education), other
# corr: True marks corresponding author (*)
ME = ["Zin HM", "Mohd Zin H", "Zin H", "Zin MHM", "Mohd Zin MHB", "Zin M"]
PUBS = [
    dict(id="basaif2026", year=2026, authors="Basaif A, Oresegun A, Zubair HT, Zin HM, et al.", title="Pulse-resolved real-time dosimetry in FLASH radiotherapy using Ge-doped silica fiber scintillators", journal="Radiation Physics and Chemistry", ref="", doi="10.1016/j.radphyschem.2025.113197", topic="dos"),
    dict(id="mohyedin2025", year=2025, authors="Mohyedin MZ, Zin HM, Ung NM, Bradley DA, Abdul Rahman AT", title="Stability of PRESAGE® dosimeter for end-to-end radiotherapy dosimetry audit and dose delivery", journal="Radiation Measurements", ref="184:107434", doi="10.1016/j.radmeas.2025.107434", topic="dos"),
    dict(id="chuah2025", year=2025, authors="Chuah KW, Appalanaido GK, Rahman ATA, Zin HM", title="Spatial resolution characterisation of 2D ionisation chamber detector array using linac log data", journal="Health and Technology", ref="", doi="10.1007/s12553-025-00974-8", topic="qa", corr=True),
    dict(id="nuruddeen2025", year=2025, authors="Nuruddeen MG, Karim NKA, Appalanaido GK, Zin HM, et al.", title="Cardiovascular magnetic resonance assessment of radiation-induced cardiotoxicity in post-mastectomy breast cancer patients", journal="Radiography", ref="", doi="10.1016/j.radi.2025.103235", topic="other"),
    dict(id="alasady2025", year=2025, authors="Al-Asady AMA, Razak NNA, Zin MHM, et al.", title="Investigation of dosimetric properties for MAGAT polymer gel dosimeter embedded with methylene blue dye and zinc oxide nanoparticles using 6 MV photon beam", journal="BioNanoScience", ref="15(1):165", doi="", topic="dos"),
    dict(id="abubakar2024rev", year=2024, authors="Abubakar A, Ahidjo N, Shaukat SI, Karim NKA, Appalanaido GK, Zin HM", title="A review of accuracy of optical surface imaging systems for setup verification during breast radiotherapy", journal="Journal of Medical Imaging and Radiation Sciences", ref="", doi="10.1016/j.jmir.2024.101693", topic="img"),
    dict(id="mohyedin2024", year=2024, authors="Mohyedin MZ, Zin HM, Abubakar A, Rahman ATA", title="Study of PRESAGE® dosimeter for end-to-end 3D radiotherapy verification using an anthropomorphic phantom with bespoke dosimeter insert", journal="Physical and Engineering Sciences in Medicine", ref="47(3):955–966", doi="10.1007/s13246-024-01418-9", topic="dos"),
    dict(id="basaif2024", year=2024, authors="Basaif AA, Oresegun A, Zubair HT, Zin H, et al.", title="Phenomena observed in electron EBRT using a pulse-by-pulse radioluminescence dosimetry system with cloud-based analytics", journal="Radiation Physics and Chemistry", ref="222:111829", doi="10.1016/j.radphyschem.2024.111829", topic="dos"),
    dict(id="abubakar2024vdibh", year=2024, authors="Abubakar A, Mazlan NA, Kassim MZ, Shaukat SI, Jalil J, Appalanaido GK, Zin HM", title="Implementation of voluntary deep inspiration breath-hold radiotherapy (vDIBH-RT) for left breast cancer in a single institution in Malaysia", journal="Malaysian Journal of Medicine and Health Sciences", ref="20:132–138", doi="", topic="img"),
    dict(id="alasady2024", year=2024, authors="Al-Asady AMA, Razak NNA, Zin MHM, et al.", title="Optical investigation of MAGAT polymer gel dosimeter embedded with methylene blue dye and zinc oxide nanoparticles using UV/Vis spectrometry pre- and post-irradiation of 6 MV photon beam", journal="Polymer Bulletin", ref="81(14):13045–13069", doi="", topic="dos"),
    dict(id="abubakar2023rpc", year=2023, authors="Abubakar A, Shaukat SI, Karim NKA, Kassim MZ, Appalanaido GK, Zin HM", title="Comparison of CBCT-based image-guided radiotherapy approaches in the reduction of setup uncertainties during DIBH-RT for left breast cancer", journal="Radiation Physics and Chemistry", ref="212:111157", doi="10.1016/j.radphyschem.2023.111157", topic="img", corr=True),
    dict(id="uwais2023", year=2023, authors="U'wais FA, Radzi Y, Noor Rizan N, Zin HM", title="Validation of a digital method for patient-specific verification of VMAT treatment using a 2D ionisation detector array", journal="Radiation Physics and Chemistry", ref="202:110536", doi="10.1016/j.radphyschem.2022.110536", topic="qa", corr=True),
    dict(id="abubakar2023pesm", year=2023, authors="Abubakar A, Shaukat SI, Karim NKA, Kassim MZ, Lim SY, Appalanaido GK, Zin HM", title="Accuracy of a time-of-flight (ToF) imaging system for monitoring deep-inspiration breath-hold radiotherapy (DIBH-RT) for left breast cancer patients", journal="Physical and Engineering Sciences in Medicine", ref="46(1):339–352", doi="10.1007/s13246-023-01227-6", topic="img", corr=True),
    dict(id="basaif2023", year=2023, authors="Basaif A, Oresegun A, Zubair HT, Zin H, et al.", title="Time-resolved radiation dosimetry using a cerium and terbium co-doped YAG crystal scintillator", journal="Radiation Physics and Chemistry", ref="204:110625", doi="10.1016/j.radphyschem.2022.110625", topic="dos"),
    dict(id="tarif2022", year=2022, authors="Tarif ZH, Oresegun A, Abubakar A, Basaif A, Zin HM, et al.", title="Time-resolved radioluminescence dosimetry applications and the influence of Ge dopants in silica optical fiber scintillators", journal="Quantum Beam Science", ref="6(2):15", doi="10.3390/qubs6020015", topic="dos"),
    dict(id="zin2022", year=2022, authors="Zin HM, Abdul Rahman AT", title="Application of an in-house developed CMOS-based optical computed tomography (CMOS-OCT) imaging system for stereotactic radiosurgery dosimetry using a PRESAGE® dosimeter", journal="Radiation Physics and Chemistry", ref="194:110029", doi="10.1016/j.radphyschem.2022.110029", topic="dos", corr=True),
    dict(id="mohyedin2022rev", year=2022, authors="Mohyedin MZ, Zin HM, Adenan MZ, Abdul Rahman AT", title="A review of PRESAGE radiochromic polymer and the compositions for application in radiotherapy dosimetry", journal="Polymers", ref="14(14):2887", doi="10.3390/polym14142887", topic="dos"),
    dict(id="mohyedin2022oct", year=2022, authors="Mohyedin MZ, Zin HM, Hashim S, Bradley DA, et al.", title="2D and 3D dose analysis of PRESAGE® dosimeter using a prototype 3DmicroHD-OCT imaging system", journal="Radiation Physics and Chemistry", ref="200:110312", doi="", topic="dos"),
    dict(id="jamil2021", year=2021, authors="Jamil A, Abidin SZ, Razak KA, Zin H, Yunus MA, Rahman WN", title="Radiosensitization effects by bismuth oxide nanorods of different sizes in megavoltage external beam radiotherapy", journal="Reports of Practical Oncology and Radiotherapy", ref="26(5):773–784", doi="10.5603/rpor.a2021.0094", topic="other"),
    dict(id="basaif2021", year=2021, authors="Basaif A, Oresegun A, Tarif ZH, Zin H, et al.", title="Ge-doped silica optical fibre for time resolved radiation dosimetry", journal="Radiation Physics and Chemistry", ref="189:109669", doi="10.1016/j.radphyschem.2021.109669", topic="dos"),
    dict(id="abdullah2021", year=2021, authors="Abdullah R, Appalanaido GK, Shukor SA, Zin HM, Aziz MZA, Ishak N", title="Lateral wedge with medial only cardiac shielding (LEMONADE) technique in left chest wall adjuvant radiotherapy", journal="Reports of Practical Oncology and Radiotherapy", ref="26(6):892–898", doi="10.5603/rpor.a2021.0105", topic="other"),
    dict(id="hizam2021", year=2021, authors="Hizam DA, Jong WL, Zin HM, Ng KH, Ung NM", title="Evaluation of treatment plan quality for head and neck IMRT: a multicenter study", journal="Medical Dosimetry", ref="46(3):310–317", doi="10.1016/j.meddos.2021.03.003", topic="qa"),
    dict(id="abubakar2021", year=2021, authors="Abubakar A, Zamri NAM, Shaukat SI, Mohd Zin H", title="Automated algorithm for calculation of setup corrections and planning target volume margins for offline image-guided radiotherapy protocols", journal="Journal of Applied Clinical Medical Physics", ref="22(7):137–146", doi="10.1002/acm2.13291", topic="img", corr=True, code="https://github.com/hafizmz/IGRTmargins"),
    dict(id="oresegun2021", year=2021, authors="Oresegun A, Tarif ZH, Ghassan L, Zin H, Abdul-Rashid HA, Bradley DA", title="Radioluminescence of cylindrical and flat Ge-doped silica optical fibers for real-time dosimetry applications", journal="Applied Radiation and Isotopes", ref="176:109812", doi="10.1016/j.apradiso.2021.109812", topic="dos"),
    dict(id="ng2021", year=2021, authors="Ng KH, Wong JHD, Yeong CH, Zin HM, Jamal N", title="Medical physics contributes to the advancement in medicine", journal="ASM Science Journal", ref="14:1–7", doi="", topic="prof"),
    dict(id="bradley2020", year=2020, authors="Bradley DA, Zubair HT, Oresegun A, Louay GT, Zin HM, Ung NM, Abdul-Rashid HA", title="Time-resolved dose measurements of linear accelerator pulses using a fibre optic sensor: applications and challenges", journal="Radiation Physics and Chemistry", ref="167:108212", doi="", topic="dos"),
    dict(id="keat2020", year=2020, authors="Keat YC, Mohd Zin MHB, Mohd Abdul Aziz MZB", title="Proton therapy: Malaysian perspective", journal="Malaysian Journal of Medicine and Health Sciences", ref="16(4):344–352", doi="", topic="prof"),
    dict(id="mustaqim2020", year=2020, authors="Mustaqim AS, Yahaya NZ, Razak NNA, Zin H", title="The dose enhancement of MAGAT gel dosimeter doped with zinc oxide at 6 MV photon beam", journal="Radiation Physics and Chemistry", ref="172:108739", doi="", topic="dos"),
    dict(id="abubakar2020", year=2020, authors="Abubakar A, Zin HM", title="Characterisation of time-of-flight (ToF) imaging system for application in monitoring deep inspiration breath-hold radiotherapy (DIBH-RT)", journal="Biomedical Physics & Engineering Express", ref="6(6):065032", doi="10.1088/2057-1976/abc635", topic="img"),
    dict(id="sisin2019", year=2019, authors="Sisin NNT, Abidin SZ, Yunus MA, Zin HM, Razak KA, Rahman WN", title="Evaluation of bismuth oxide nanoparticles as radiosensitizer for megavoltage radiotherapy", journal="International Journal on Advanced Science, Engineering and Information Technology", ref="9(4):1437–1443", doi="10.18517/ijaseit.9.4.7218", topic="other"),
    dict(id="hizam2019", year=2019, authors="Hizam NDA, Ung NM, Jong WL, Zin HM, Rahman ATA, Loh JPY, Ng KH", title="Medical physics aspects of intensity-modulated radiotherapy practice in Malaysia", journal="Physica Medica", ref="67:34–39", doi="10.1016/j.ejmp.2019.10.023", topic="qa"),
    dict(id="wong2019", year=2019, authors="Wong JHD, Zin HM, Pawanchek M, Ng KH", title="Medical physicists in Malaysia: a national workforce survey 2019", journal="Physica Medica", ref="67:40–49", doi="10.1016/j.ejmp.2019.10.019", topic="prof"),
    dict(id="rosli2018", year=2018, authors="Rosli NF, Zin HM, Rahman ATA", title="Development of a CMOS-based optical computed tomography system (CMOS-OCT) for 3D radiotherapy dosimetry", journal="Health and Technology", ref="8(3):189–196", doi="10.1007/s12553-018-0235-5", topic="dos"),
    dict(id="shuaib2018", year=2018, authors="Shuaib IL, Zin HM, Aziz MZA, Osman ND, Zainon R", title="FRCR Physics MCQs in Clinical Radiology", journal="Springer, Singapore (book)", ref="", doi="", topic="prof"),
    dict(id="zahaimi2014", year=2014, authors="Zahaimi NA, Ooi Abdullah MHR, Zin H, et al.", title="Dopant concentration and thermoluminescence (TL) properties of tailor-made Ge-doped SiO2 fibres", journal="Radiation Physics and Chemistry", ref="104:297–301", doi="", topic="dos"),
    dict(id="zin2013", year=2013, authors="Zin HM, Harris EJ, Osmond JPF, Allinson NM, Evans PM", title="Towards real-time VMAT verification using a prototype, high-speed CMOS active pixel sensor", journal="Physics in Medicine and Biology", ref="58(10):3359–3375", doi="10.1088/0031-9155/58/10/3359", topic="qa", corr=True),
    dict(id="osmond2011", year=2011, authors="Osmond JPF, Zin HM, Harris EJ, Lupica G, Allinson NM, Evans PM", title="Imaging of moving fiducial markers during radiotherapy using a fast, efficient active pixel sensor based EPID", journal="Medical Physics", ref="38:6152", doi="10.1118/1.3651632", topic="img"),
    dict(id="zin2010", year=2010, authors="Zin HM, Konstantinidis AC, Harris EJ, Osmond JPF, et al.", title="Characterisation of regional variations in a stitched CMOS active pixel sensor", journal="Nuclear Instruments and Methods in Physics Research A", ref="620:540–548", doi="10.1016/j.nima.2010.02.269", topic="img"),
]
HIGHLIGHTS = ["abubakar2023pesm", "zin2022", "abubakar2021", "zin2013"]

TOPICS = [("all", "All"), ("dos", "Dosimetry"), ("img", "Imaging & IGRT"), ("qa", "Verification & QA"), ("prof", "Profession & education"), ("other", "Other")]

# ---------------------------------------------------------------- people
CURRENT = [
    ("Fatima Adel Jibri U'wais", "PhD Medical Physics", "Real-time patient-specific QA for motion-adapted radiotherapy using linac log data", "2025", "log-file-qa"),
    ("Mohd Haris Ridzuan Ooi Abdullah", "PhD Medical Physics", "Phantom-less patient-specific QA for advanced radiotherapy", "2025", "log-file-qa"),
    ("Tan Hui Sin", "MSc by research (part-time)", "Dosimetric and geometric verification in image-guided VMAT for nasopharyngeal carcinoma: a single-site study", "2025", "igrt"),
    ("Muhammad Norezzuan Abu Bakar", "MSc by research (part-time)", "Quantitative CT image quality metrics based on anatomic features, using a head and neck phantom", "2025", ""),
    ("Habib Saad", "PhD Radiotherapy", "Optimisation of cone-beam CT imaging with the aid of a time-of-flight imaging system", "2024", "igrt"),
    ("Xu Yi", "PhD Radiotherapy", "Machine-learning prediction of cardiotoxicity in radiotherapy patients", "2024", ""),
    ("Nur Aqila Mazlan", "PhD Radiotherapy", "Optimisation of a ToF–CMOS system for deep inspiration breath-hold radiotherapy", "2023", "surface-imaging-dibh"),
]
ALUMNI = [
    ("Chuah Kai Wei", "MSc Medical Physics", "Accuracy of 2D detector arrays for patient-specific QA in advanced radiotherapy", "2022–2025"),
    ("Auwal Abubakar", "PhD Radiotherapy", "Optimisation of image-guided radiotherapy for advanced radiotherapy treatment", "2017–2022"),
    ("Lim Siew Yong", "PhD Medical Physics", "Hybrid ToF–CMOS image sensor for advanced radiotherapy", "2015–2022"),
    ("Fatima Owais (U'wais)", "MSc Medical Physics", "Patient-specific QA for IMRT using gamma analysis of log-data-generated fluence", "2019–2022"),
    ("Nada Alia M. Zamri", "MSc Medical Physics", "Dosimetric accuracy of IG-IMRT for head and neck cancer", "2016–2019"),
    ("Kasmayanti Sakaria", "MSc Medical Physics", "Optimisation of the quality assurance programme in advanced radiotherapy", "2016–2019"),
    ("Nur Shaheera Midi", "MSc Medical Physics", "Verification of dynamic multileaf collimator treatment delivery", "2015–2017"),
    ("Nurul Farah Rosli", "MSc Medical Physics", "Development of an optical CT imaging system for complex radiotherapy dosimetry", "2015–2017"),
]
COSUP = [
    ("Efendi Muhammad Arif", "PhD Medical Physics", "Monte Carlo simulation of various ions in charged particle cancer therapy", "2020–2024"),
    ("Ahmed Mohamed Abid Alasady", "PhD Medical Physics", "Zinc oxide as radiosensitiser in nasopharynx cancer radiotherapy using a 3D gel system", "2020–2023"),
    ("Raizulnasuha Ab Rashid", "PhD Medical Physics", "Radiobiological characterisation of gold nanoparticle radiosensitisation in advanced radiotherapy", "2016–2021"),
    ("Ahmad Shafawi Mustaqim Khaizir", "MSc Medical Physics", "Dose enhancement of MAGAT gel dosimeter doped with zinc oxide at 6 MV", "2019–2020"),
]

# ---------------------------------------------------------------- software
SOFTWARE = [
    dict(name="IGRT margins", repo="https://github.com/hafizmz/IGRTmargins", lang="MATLAB", licence="",
         desc="Extracts translational set-up errors from cone-beam CT logs, then calculates population set-up error, PTV margins (van Herk recipe) and offline correction protocols (NAL and eNAL).",
         cite="abubakar2021"),
    dict(name="Gamma index analysis", repo="https://github.com/hafizmz/gamma", lang="MATLAB", licence="GPL-3.0",
         desc="Gamma index comparison of measured and calculated dose distributions, with importers for DICOM dose files and PTW MCC detector-array files.",
         cite=""),
    dict(name="TCS-56 programme alignment tool", repo="https://github.com/hafizmz/tcs56-programme-alignment", lang="MATLAB", licence="",
         desc="Assesses a medical physics degree programme against the IAEA TCS-56 curriculum standard and reports alignment with confidence levels. Supplementary software for a manuscript on medical physics education in Malaysia.",
         cite=""),
    dict(name="Beam On! games", repo="https://github.com/hafizmz/beam-on", lang="HTML / JavaScript", licence="",
         desc="Source code of the Beam On! educational games about medical physics.",
         cite=""),
]

# ---------------------------------------------------------------- teaching
COURSES = [
    ("Course coordinator · USM", "TRX 500 Research Methodology in Medicine & Health Sciences", "Coordinator of the core research-methods course for MSc and PhD by research students, including software for quantitative analysis."),
    ("Master of Medicine", "Physics for Nuclear Medicine (Phase 1)", "Physics module for nuclear medicine trainees: radionuclide production, radiation detectors and radiotherapy modalities. Also taught for the Master of Medicine (Radiology)."),
    ("Specialist training", "FRCR Physics Part 1", "Physics teaching, revision workshops and mock exams for clinical oncology and clinical radiology trainees, following the FRCR UK curriculum. Co-author of <em>FRCR Physics MCQs in Clinical Radiology</em> (Springer)."),
]

# ---------------------------------------------------------------- outreach
GAMES = [
    ("Beam On! Junior", "beam-on/junior/", "Ages 4–12 · English / BM", "Children become the hospital's medical physicist for the day, exploring X-ray, ultrasound, MRI and radiotherapy rooms."),
    ("Beam On: First Light", "beam-on/first-light/", "Ages 15–17 · SPM / IGCSE", "Six chapters set in a Malaysian cancer centre, each built on school physics, with career cards and the route into medical physics."),
    ("Beam On!", "beam-on/play/", "Simulation · 15+", "Build and run a radiotherapy department: commission a linac, run daily QA and answer real physics calls."),
    ("Cancer Cure Quest Junior", "cancercurequest/", "Ages 4+ · English / BM", "A cancer science game and picture book with Mentari the sun bear."),
]
OUTREACH_EARLIER = "Earlier outreach includes school career talks in Penang, teaching science to blind secondary students at St Nicholas Centre, and the Malaysian Biophysics Awareness Programme."

# ---------------------------------------------------------------- news (newest first)
NEWS = [
    ("2026-11", "Radiation Awareness Week and International Day of Medical Physics", "MAMP and the Tun Abdullah Ahmad Badawi Cancer Centre marked IDMP 2026 with an ePoster competition and a Radiation Awareness Week at PKTAAB, USM Bertam, from 1 to 6 November."),
    ("2026-11", "Cancer Cure Quest Junior released", "A free cancer science game and picture book for children aged 4 and up, in English and Bahasa Melayu.", "cancercurequest/"),
    ("2026-10", "14th International Seminar on Medical Physics (ISMP 2026)", "MAMP's seminar, themed <em>The Evolving Role of Medical Physics in Sustainable Healthcare</em>, was held on 10–11 October at MSU Shah Alam."),
    ("2026-10", "Beam On! games online", "Three free medical physics games, from Beam On! Junior for young children to a full radiotherapy department simulation, are now online.", "beam-on/"),
    ("2026-07", "MAMP Borneo Workshop in Kuching", "A radiological emergency workshop with the Sarawak State Health Department, 23–24 July."),
    ("2026-02", "MAMP strategic workshop sets the 2026 roadmap", "The MAMP committee agreed three priorities: governance and sustainability, stakeholder engagement, and a more united medical physics community."),
    ("2026", "New paper on FLASH dosimetry", "Pulse-resolved real-time dosimetry in FLASH radiotherapy using Ge-doped silica fibre scintillators, in <em>Radiation Physics and Chemistry</em>.", "doi:10.1016/j.radphyschem.2025.113197"),
    ("2025", "Visiting academic at Osaka University", "A research visit working on proton beam dosimetry with PRESAGE® dosimeters and optical CT."),
    ("2025", "PRESAGE® stability for end-to-end audit", "New paper in <em>Radiation Measurements</em> on dosimeter stability for 3D dosimetry audit.", "doi:10.1016/j.radmeas.2025.107434"),
    ("2024", "RUTrans programme awarded", "A USM transdisciplinary research programme (2024–2027) on CMOS–ToF image guidance and AI-driven planning for breast cancer radiotherapy."),
]

# ---------------------------------------------------------------- join us
JOIN_TOPICS = [
    ("Real-time verification", "log-file-qa", "Linac log data for real-time and phantom-less patient-specific QA."),
    ("Dosimetry audit", "dosimetry-audit", "End-to-end and remote audits for radiotherapy centres."),
    ("3D dosimetry", "3d-dosimetry", "Optical CT readout of PRESAGE® dosimeters for complex photon and proton treatments."),
    ("Surface imaging", "surface-imaging-dibh", "ToF–CMOS cameras for breath-hold breast radiotherapy, with AI-driven planning (RUTrans)."),
    ("Image guidance", "igrt", "Cone-beam CT optimisation, set-up error analysis and margins."),
]
JOIN_CHECKLIST = [
    "Your CV",
    "Academic transcripts",
    "A short statement of your research interests, naming the area above that interests you most",
    "Whether you plan to study full-time or part-time, and how you plan to fund your studies",
]
