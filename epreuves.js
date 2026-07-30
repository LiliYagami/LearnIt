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
      }
    ]
  }
];
