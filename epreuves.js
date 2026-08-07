/* ============================================================
   LearnIt — epreuves.js
   Banque d'épreuves SIL, distincte du cursus (data.js/CURRICULUM).
   Regroupement par bloc officiel MESRS/DGES/DEPES (Tronc Commun /
   Spécialité / EPP). Sources : Epreuve/G1…G25 (voir CahierDeCharge.md
   pour la méthode de sélection/dédoublonnage).
   ============================================================ */

const EPREUVES = [
  {
    id: "tronc_commun",
    label: "Tronc Commun",
    icon: "🧱",
    epreuves: [
      {
        id: "g1", label: "Tronc Commun — 2018", annee: "2018", duree: "3h",
        enonce: "08_Banque_Epreuves/G1_tronc_commun_2018/enonce.md",
        corrige: "08_Banque_Epreuves/G1_tronc_commun_2018/corrige.md",
        source: "Epreuve/G1/SIL - Tronc commun 2018.pdf"
      },
      {
        id: "g4", label: "Réseaux — Série B (QCM)",
        enonce: "08_Banque_Epreuves/G4_reseaux_serie_b/enonce.md",
        corrige: "08_Banque_Epreuves/G4_reseaux_serie_b/corrige.md",
        source: "Epreuve/G4/Épreuve - Réseaux et Protocoles (Série B).pdf"
      },
      {
        id: "g8", label: "Tronc Commun — 2022 (+ correction officielle)", annee: "2022", duree: "2h",
        enonce: "08_Banque_Epreuves/G8_tronc_commun_2022/enonce.md",
        corrige: "08_Banque_Epreuves/G8_tronc_commun_2022/corrige.md",
        source: "Epreuve/G8/Epreuve_SIL_Tronc_Commun_2022.pdf + correction_epreuve_sil_2022.pdf"
      },
      {
        id: "g10", label: "QCM — Architecture & langages web",
        enonce: "08_Banque_Epreuves/G10_qcm_architecture_web/enonce.md",
        corrige: "08_Banque_Epreuves/G10_qcm_architecture_web/corrige.md",
        source: "Epreuve/G10/Epreuve_Informatique_QCM.pdf"
      },
      {
        id: "g13", label: "Réseaux — Série A (QCM)",
        enonce: "08_Banque_Epreuves/G13_reseaux_serie_a/enonce.md",
        corrige: "08_Banque_Epreuves/G13_reseaux_serie_a/corrige.md",
        source: "Epreuve/G13/Epreuve_Reseaux_Informatiques_SERIE_A.pdf"
      },
      {
        id: "g20", label: "Réseaux — Série F (QCM)",
        enonce: "08_Banque_Epreuves/G20_reseaux_serie_f/enonce.md",
        corrige: "08_Banque_Epreuves/G20_reseaux_serie_f/corrige.md",
        source: "Epreuve/G20/Epreuve_Reseaux_Serie_F.pdf"
      },
      {
        id: "g22", label: "Examen National de Licence — Tronc Commun", duree: "2h",
        enonce: "08_Banque_Epreuves/G22_examen_national_tronc_commun/enonce.md",
        corrige: "08_Banque_Epreuves/G22_examen_national_tronc_commun/corrige.md",
        source: "Epreuve/G22/Epreuve_Examen_National_Licence_SIL.pdf"
      },
      {
        id: "g23", label: "Révisions ATO SIL3 — 2023 (document global)", annee: "2023",
        enonce: "08_Banque_Epreuves/G23_revisions_ato_sil3_2023/enonce.md",
        corrige: "08_Banque_Epreuves/G23_revisions_ato_sil3_2023/corrige.md",
        source: "Epreuve/G23/REVISIONS_ATO_SIL3_2023.pdf"
      },
      {
        id: "g24", label: "Architecture & logique combinatoire (spécimen G24)",
        enonce: "08_Banque_Epreuves/G24_architecture_logique_combinatoire/enonce.md",
        corrige: "08_Banque_Epreuves/G24_architecture_logique_combinatoire/corrige.md",
        source: "Epreuve/G24/Epreuve_G24_Systeme_Informatique_Retranscription.pdf"
      },
      {
        id: "tc_architecture_excel_reseaux", label: "QCM — Architecture, Excel, Réseaux", duree: "2h",
        enonce: "08_Banque_Epreuves/TC_architecture_excel_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/TC_architecture_excel_reseaux/corrige.md",
        source: "Epreuve/PDFs/SYSTÈME INFORMATIQUE ET LOGICIEL - TRONC COMMUN.pdf"
      },
      {
        id: "tc_specimen_paie_btp", label: "Spécimen MESRS — Architecture, Paie BTP, Réseaux", duree: "3h",
        enonce: "08_Banque_Epreuves/TC_specimen_paie_btp_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/TC_specimen_paie_btp_reseaux/corrige.md",
        source: "Epreuve/PDFs/SYSTÈMES INFORMATIQUES ET LOGICIELS- TC.pdf"
      },
      {
        id: "tc_qcm_web_tableur_reseaux", label: "QCM — Architecture, Web, Tableur, Réseaux", duree: "2h",
        enonce: "08_Banque_Epreuves/TC_qcm_architecture_web_tableur_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/TC_qcm_architecture_web_tableur_reseaux/corrige.md",
        source: "Epreuve/PDFs/TRONC COMMUN - SIL.pdf"
      },
      {
        id: "essf_numeration_bases", label: "ESSF — Systèmes de numération (binaire/hexa/bases)", duree: "20 min",
        enonce: "08_Banque_Epreuves/ESSF_numeration_bases_binaire_hexa/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_numeration_bases_binaire_hexa/corrige.md",
        source: "Epreuve/PDFs/ÉCOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF)2.pdf"
      },
      {
        id: "essf5_ato", label: "ESSF — Dossier 5 : ATO / Architecture (QCM)", duree: "15 min", dossier: 5,
        enonce: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/corrige.md",
        source: "Epreuve/PDFs/ÉCOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF)1.pdf (dossier 5)"
      },
      {
        id: "tc_horeb_td1", label: "HOREB — TD 1 : QCM Web, Architecture, Excel, Réseaux", annee: "2026", duree: "2h",
        enonce: "08_Banque_Epreuves/TC_horeb_td1_technoweb_ato_excel_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/TC_horeb_td1_technoweb_ato_excel_reseaux/corrige.md",
        source: "Epreuve/PDFs/ADITIONALPDFs/SUJET TC TD1 du 4 JUILLET.pdf"
      },
      {
        id: "tc_horeb_td2", label: "HOREB — TD 2 : Web, Architecture (QCM) + Excel, Réseaux (exercices)", annee: "2026", duree: "2h",
        enonce: "08_Banque_Epreuves/TC_horeb_td2_technoweb_ato_excel_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/TC_horeb_td2_technoweb_ato_excel_reseaux/corrige.md",
        source: "Epreuve/PDFs/ADITIONALPDFs/TD_02_TC SIL.pdf"
      },
      {
        id: "tc_horeb_td3", label: "HOREB — TD 3 : Web, ATO (QCM) + Excel, Réseaux VLSM (exercices)", annee: "2026", duree: "2h",
        enonce: "08_Banque_Epreuves/TC_horeb_td3_technoweb_ato_excel_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/TC_horeb_td3_technoweb_ato_excel_reseaux/corrige.md",
        source: "Epreuve/PDFs/ADITIONALPDFs/TD_3_TC.pdf"
      }
    ]
  },
  {
    id: "specialite",
    label: "Spécialité",
    icon: "🎓",
    epreuves: [
      {
        id: "g6", label: "Révision Licence — MCD, BDD, UML/Merise",
        enonce: "08_Banque_Epreuves/G6_revision_licence_mcd_uml/enonce.md",
        corrige: "08_Banque_Epreuves/G6_revision_licence_mcd_uml/corrige.md",
        source: "Epreuve/G6/revision_licence_epreuve.pdf (≈ Epreuve/G12)"
      },
      {
        id: "g7", label: "Télécommunications — synthèse & QCM",
        enonce: "08_Banque_Epreuves/G7_telecommunications/enonce.md",
        corrige: "08_Banque_Epreuves/G7_telecommunications/corrige.md",
        source: "Epreuve/G7/telecommunications_cours_qcm.pdf"
      },
      {
        id: "g15", label: "QCM — Modélisation UML", duree: "2h",
        enonce: "08_Banque_Epreuves/G15_specialite_qcm_uml/enonce.md",
        corrige: "08_Banque_Epreuves/G15_specialite_qcm_uml/corrige.md",
        source: "Epreuve/G15/epreuve_specialite_sil.pdf"
      },
      {
        id: "g19", label: "Spécialité 2022 — Cas couturiers (UML)", annee: "2022", duree: "2h",
        enonce: "08_Banque_Epreuves/G19_specialite_2022_couturiers/enonce.md",
        corrige: "08_Banque_Epreuves/G19_specialite_2022_couturiers/corrige.md",
        source: "Epreuve/G19/Epreuve_SIL_Specialite_2022.pdf"
      },
      {
        id: "g21", label: "Modélisation UML — Cas commande de pizzas",
        enonce: "08_Banque_Epreuves/G21_uml_pizzas/enonce.md",
        corrige: "08_Banque_Epreuves/G21_uml_pizzas/corrige.md",
        source: "Epreuve/G21/Epreuve_Modélisation_UML.pdf"
      },
      {
        id: "g25", label: "Téléinformatique — texte à trous",
        enonce: "08_Banque_Epreuves/G25_teleinformatique/enonce.md",
        corrige: "08_Banque_Epreuves/G25_teleinformatique/corrige.md",
        source: "Epreuve/G25/Epreuve_Teleinformatique_SIL.pdf"
      },
      {
        id: "enl_specialite_formation", label: "Examen National — Cas Centre de Formation + Compagnie Aérienne", duree: "2h",
        enonce: "08_Banque_Epreuves/ENL_specialite_formation/enonce.md",
        corrige: "08_Banque_Epreuves/ENL_specialite_formation/corrige.md",
        source: "Epreuve/PDFs/EXAMEN NATIONAL DE LICENCE.pdf"
      },
      {
        id: "enl2025_sql_articles", label: "Examen National 2025 — Requêtes SQL (Articles/Fournisseurs)",
        enonce: "08_Banque_Epreuves/ENL2025_sql_articles/enonce.md",
        corrige: "08_Banque_Epreuves/ENL2025_sql_articles/corrige.md",
        source: "Epreuve/PDFs/EXAMEN NATIONAL SESSION 2025 SIL.pdf"
      },
      {
        id: "specialite_billetterie", label: "Cas « Billetterie de spectacles » (UML/SQL/Réseaux)", duree: "2h",
        enonce: "08_Banque_Epreuves/Specialite_billetterie_spectacles/enonce.md",
        corrige: "08_Banque_Epreuves/Specialite_billetterie_spectacles/corrige.md",
        source: "Epreuve/PDFs/SIL ÉPREUVE PAS CLAIRE.pdf"
      },
      {
        id: "specialite_qcm_uml_bdd_poo_reseaux", label: "QCM — UML, BDD, POO, Réseaux", duree: "2h",
        enonce: "08_Banque_Epreuves/Specialite_qcm_uml_bdd_poo_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/Specialite_qcm_uml_bdd_poo_reseaux/corrige.md",
        source: "Epreuve/PDFs/SYSTÈME INFORMATIQUE ET LOGICIEL - SPÉCIALITÉ.pdf"
      },
      {
        id: "specialite_gdiz", label: "UML, BDD et étude de cas — GDIZ", duree: "2h",
        enonce: "08_Banque_Epreuves/Specialite_uml_bdd_etudecas_gdiz/enonce.md",
        corrige: "08_Banque_Epreuves/Specialite_uml_bdd_etudecas_gdiz/corrige.md",
        source: "Epreuve/PDFs/ÉPREUVE DE SPÉCIALITÉ - SIL.pdf"
      },
      {
        id: "essf_specialite_reseaux", label: "ESSF — Spécialité : Réseaux informatiques", duree: "25 min",
        enonce: "08_Banque_Epreuves/ESSF_specialite_reseaux/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_specialite_reseaux/corrige.md",
        source: "Epreuve/PDFs/ECOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF) - 3.pdf"
      },
      {
        id: "essf5_uml", label: "ESSF — Dossier 1 : UML (QCM)", duree: "15 min", dossier: 1,
        enonce: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/corrige.md",
        source: "Epreuve/PDFs/ÉCOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF)1.pdf (dossier 1)"
      },
      {
        id: "essf5_sql", label: "ESSF — Dossier 2 : Requêtes SQL (QCM)", duree: "15 min", dossier: 2,
        enonce: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/corrige.md",
        source: "Epreuve/PDFs/ÉCOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF)1.pdf (dossier 2)"
      },
      {
        id: "specialite_horeb_td1", label: "HOREB — TD 1 : Cas « Loisirs & Compagnie » (UML/SQL/POO/Réseaux)", annee: "2026", duree: "5h",
        enonce: "08_Banque_Epreuves/Specialite_horeb_td1_loisirs_compagnie/enonce.md",
        corrige: "08_Banque_Epreuves/Specialite_horeb_td1_loisirs_compagnie/corrige.md",
        source: "Epreuve/PDFs/ADITIONALPDFs/SUJET ES TD1 du 5 JUILLET.pdf"
      },
      {
        id: "specialite_horeb_td2", label: "HOREB — TD 2 : Cas « COOPCAJOU » (MERISE/SQL/POO/Sécurité réseau)", annee: "2026", duree: "5h",
        enonce: "08_Banque_Epreuves/Specialite_horeb_td2_coopcajou/enonce.md",
        corrige: "08_Banque_Epreuves/Specialite_horeb_td2_coopcajou/corrige.md",
        source: "Epreuve/PDFs/ADITIONALPDFs/SUJET ES TD2 du 12 JUILLET.pdf"
      },
      {
        id: "specialite_horeb_td3", label: "HOREB — TD 3 : QCM UML, BDD, POO, Réseaux", annee: "2026", duree: "5h",
        enonce: "08_Banque_Epreuves/Specialite_horeb_td3_qcm/enonce.md",
        corrige: "08_Banque_Epreuves/Specialite_horeb_td3_qcm/corrige.md",
        source: "Epreuve/PDFs/ADITIONALPDFs/SUJET ES TD3 du 19 JUILLET.pdf"
      }
    ]
  },
  {
    id: "epp",
    label: "Épreuve Pratique Professionnelle",
    icon: "💻",
    epreuves: [
      {
        id: "g3", label: "Entraînement Développement Web (QCM)",
        enonce: "08_Banque_Epreuves/G3_qcm_dev_web_entrainement/enonce.md",
        corrige: "08_Banque_Epreuves/G3_qcm_dev_web_entrainement/corrige.md",
        source: "Epreuve/G3/Épreuve - Entrainement Développement Web.pdf"
      },
      {
        id: "g11", label: "Laravel — QCM",
        enonce: "08_Banque_Epreuves/G11_laravel_qcm/enonce.md",
        corrige: "08_Banque_Epreuves/G11_laravel_qcm/corrige.md",
        source: "Epreuve/G11/Epreuve_Laravel_SIL_TD2_QCM.pdf"
      },
      {
        id: "g16", label: "QCM — Développement Web (HTML/CSS/PHP/JS)",
        enonce: "08_Banque_Epreuves/G16_qcm_dev_web/enonce.md",
        corrige: "08_Banque_Epreuves/G16_qcm_dev_web/corrige.md",
        source: "Epreuve/G16/epreuve_qcm_developpement_web.pdf"
      },
      {
        id: "g17", label: "EPP 2018 — Cas ONG FORCEG", annee: "2018", duree: "3h",
        enonce: "08_Banque_Epreuves/G17_epp_forceg_2018/enonce.md",
        corrige: "08_Banque_Epreuves/G17_epp_forceg_2018/corrige.md",
        source: "Epreuve/G17/epreuve_pratique_professionnelle_2018.pdf"
      },
      {
        id: "g18", label: "Laravel — Projet CRUD (Bibliothèque numérique)",
        enonce: "08_Banque_Epreuves/G18_laravel_crud/enonce.md",
        corrige: "08_Banque_Epreuves/G18_laravel_crud/corrige.md",
        source: "Epreuve/G18/Epreuve_Laravel_TD2_Projet_CRUD.pdf"
      },
      {
        id: "essf_epp_qcm_2025", label: "ESSF — QCM HTML5/PHP/CSS/MySQL/JS (Session 2025)", duree: "15 min",
        enonce: "08_Banque_Epreuves/ESSF_epp_qcm_2025/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_epp_qcm_2025/corrige.md",
        source: "Epreuve/PDFs/EXAMEN NATIONAL SESSION 2025 SIL.pdf"
      },
      {
        id: "essf_technologies_web_2025", label: "Révision — CSS/Frameworks, Serveur local, JS, PHP OOP (2025)",
        enonce: "08_Banque_Epreuves/ESSF_technologies_web_2025/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_technologies_web_2025/corrige.md",
        source: "Epreuve/PDFs/RÉVISION EXAMEN NATIONAL SESSION 2025.pdf"
      },
      {
        id: "essf_epp_techweb", label: "ESSF — EPP Tech Web (HTML/CSS/MySQL/PHP/JS)", duree: "15 min",
        enonce: "08_Banque_Epreuves/ESSF_epp_techweb/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_epp_techweb/corrige.md",
        source: "Epreuve/PDFs/ECOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF) - 3.pdf"
      },
      {
        id: "epp_marches_kouande", label: "QCM Web/PHP/MySQL + Étude de cas « Marchés de Kouandé »", duree: "2h",
        enonce: "08_Banque_Epreuves/EPP_qcm_web_php_etudecas_marches_kouande/enonce.md",
        corrige: "08_Banque_Epreuves/EPP_qcm_web_php_etudecas_marches_kouande/corrige.md",
        source: "Epreuve/PDFs/ÉPREUVE PRATIQUE PROFESSIONNELLE - SIL.pdf"
      },
      {
        id: "epp_php_mysql_sport", label: "PHP/MySQL — Gestion des inscriptions sportives inter-lycées", duree: "2h",
        enonce: "08_Banque_Epreuves/EPP_php_mysql_inscriptions_sportives/enonce.md",
        corrige: "08_Banque_Epreuves/EPP_php_mysql_inscriptions_sportives/corrige.md",
        source: "Epreuve/PDFs/ÉPREUVES DE PRATIQUE PROFESSIONNELLE - PHP_MySQL.pdf"
      },
      {
        id: "essf5_techweb", label: "ESSF — Dossier 3 : Technologies web (QCM)", duree: "15 min", dossier: 3,
        enonce: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/corrige.md",
        source: "Epreuve/PDFs/ÉCOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF)1.pdf (dossier 3)"
      },
      {
        id: "essf5_reseaux", label: "ESSF — Dossier 4 : Réseaux informatiques (QCM)", duree: "15 min", dossier: 4,
        enonce: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/enonce.md",
        corrige: "08_Banque_Epreuves/ESSF_5_qcm_uml_sql_web_reseaux_ato/corrige.md",
        source: "Epreuve/PDFs/ÉCOLE SUPÉRIEURE SAINTE FÉLICITÉ (ESSF)1.pdf (dossier 4)"
      }
    ]
  }
];
