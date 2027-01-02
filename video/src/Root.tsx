import {Composition} from 'remotion';
import {SuperviseurHSE, TOTAL_FRAMES} from './SuperviseurHSE';
import {FPS} from './theme';
import {EquipeHSE, EQUIPE_FRAMES} from './equipe/EquipeHSE';
import {Prevention, PREVENTION_FRAMES} from './prevention/Prevention';
import {Iso, ISO_FRAMES} from './iso/Iso';
import {Roles, ROLES_FRAMES} from './roles/Roles';
import {PyramideQHSE, PYRAMIDE_FRAMES} from './pyramide/Pyramide';
import {Promo, PROMO_FRAMES} from './promo/Promo';
import {DangerRisque, DANGER_FRAMES} from './danger/Danger';
import {CharteQualite, CHARTE_FRAMES} from './charte/Charte';
import {EpiEpc, EPI_FRAMES} from './epi/EpiEpc';
import {InductionHSE, INDUCTION_FRAMES} from './induction/Induction';
import {IntegrationHSE, INTEGRATION_FRAMES} from './integration/Integration';
import {TirantAir, TIRANT_FRAMES} from './tirant/Tirant';
import {TirantCouverture} from './tirant/Couverture';
import {ResponsableQHSE, RESPONSABLE_FRAMES} from './responsable/Responsable';
import {ResponsableCouverture} from './responsable/Couverture';
import {NormesISO, NORMES_FRAMES} from './normes/Normes';
import {NormesCouverture} from './normes/Couverture';
import {EspacesConfines, CONFINES_FRAMES} from './confines/Confines';
import {ConfinesCouverture} from './confines/Couverture';
import {IncidentAccident, INCIDENT_FRAMES} from './incident/Incident';
import {IncidentCouverture} from './incident/Couverture';
import {QseQhse, QHSE_FRAMES} from './qhse/Qhse';
import {PlanPrevention, PLAN_FRAMES} from './prevention2/PlanPrevention';
import {PlanPreventionCouverture} from './prevention2/CouverturePlan';
import {DangerRisque2, DANGER2_FRAMES} from './danger2/DangerRisque';
import {DangerRisqueCouverture} from './danger2/Couverture';
import {Iso2026, ISO26_FRAMES} from './iso26/Iso2026';
import {Iso2026Couverture} from './iso26/Couverture';
import {Ishikawa, ISHIKAWA_FRAMES} from './ishikawa/Ishikawa';
import {IshikawaCouverture} from './ishikawa/Couverture';
import {Certification2, CERTIF_FRAMES} from './certif/Certification';
import {CertificationCouverture} from './certif/Couverture';
import {Pieges, PIEGES_FRAMES} from './pieges/Pieges';
import {PiegesPartie2Couverture} from './pieges/Couverture';
import {PodcastStudio, PodcastVertical, PODCAST_FRAMES} from './podcast/Podcast';
import {Hauteur, HAUTEUR_FRAMES} from './hauteur/Hauteur';
import {HauteurCouverture} from './hauteur/Couverture';
import {RisqueBrut, RISQUEBRUT_FRAMES} from './risquebrut/RisqueBrut';
import {RisqueBrutCouverture} from './risquebrut/Couverture';
import {Dico, DICO_FRAMES} from './dico/Dico';
import {DicoCouverture} from './dico/Couverture';
import {Vocab, VOCAB_FRAMES} from './vocab/Vocab';
import {VocabCouverture} from './vocab/Couverture';
import {Zones, ZONES_FRAMES} from './zones/Zones';
import {Arsenal, ARSENAL_FRAMES} from './arsenal/Arsenal';
import {ArsenalCouverture} from './arsenal/Couverture';
import {Swot, SWOT_FRAMES} from './swot/Swot';
import {SwotCouverture} from './swot/Couverture';
import {Docs5, DOCS5_FRAMES} from './docs5/Docs5';
import {Docs5Couverture} from './docs5/Couverture';
import {Ident, IDENT_FRAMES} from './ident/Ident';
import {IdentCouverture} from './ident/Couverture';
import {Familles, FAMILLES_FRAMES} from './familles/Familles';
import {FamillesCouverture} from './familles/Couverture';
import {Pls, PLS_FRAMES} from './pls/Pls';
import {DuerpPdp, DUERPPDP_FRAMES} from './duerppdp/DuerpPdp';
import {DuerpPdpCouverture} from './duerppdp/Couverture';
import {IdentUi, IDENTUI_FRAMES} from './identui/IdentUi';
import {IdentUiCouverture} from './identui/Couverture';
import {IdentUiRubalise, IDENTUI_RUBALISE_FRAMES} from './identui/IdentUiRubalise';
import {EquipeHse, EQUIPEHSE_FRAMES} from './equipeui/EquipeUi';
import {EquipeHseCouverture} from './equipeui/Couverture';
import {TableauBord, TABLEAUBORD_FRAMES} from './tableaubord/TableauBord';
import {TableauBordCouverture} from './tableaubord/Couverture';
import {NormeIso, NORMEISO_FRAMES} from './normeiso/NormeIso';
import {NormeIsoCouverture} from './normeiso/Couverture';
import {Iso9001Monde, ISO9001MONDE_FRAMES} from './iso9001monde/Iso9001Monde';
import {Iso9001MondeCouverture} from './iso9001monde/Couverture';
import {CompterAcc, COMPTERACC_FRAMES} from './compteracc/CompterAcc';
import {CompterAccCouverture} from './compteracc/Couverture';
import {AccidentAZ, ACCIDENTAZ_FRAMES} from './accidentaz/AccidentAZ';
import {AccidentAZCouverture} from './accidentaz/Couverture';
import {CertifIso, CERTIFISO_FRAMES} from './certifiso/CertifIso';
import {CertifIsoCouverture} from './certifiso/Couverture';
import {GuideIso, GUIDEISO_FRAMES} from './guideiso/GuideIso';
import {GuideIsoCouverture} from './guideiso/Couverture';
import {InductionHse, INDUCTIONHSE_FRAMES} from './inductionhse/InductionHse';
import {InductionHseCouverture} from './inductionhse/Couverture';
import {HierarchiePrev, HIERARCHIEPREV_FRAMES} from './hierarchieprev/HierarchiePrev';
import {HierarchiePrevCouverture} from './hierarchieprev/Couverture';
import {PermisFeu, PERMISFEU_FRAMES} from './permisfeu/PermisFeu';
import {PermisFeuCouverture} from './permisfeu/Couverture';
import {DangerSoudage, DANGERSOUDAGE_FRAMES} from './dangersoudage/DangerSoudage';
import {DangerSoudageCouverture} from './dangersoudage/Couverture';
import {FeuClasseA, FEUCLASSEA_FRAMES} from './feuclassea/FeuClasseA';
import {FeuClasseACouverture} from './feuclassea/Couverture';
import {OriginesIncendie, ORIGINESINCENDIE_FRAMES} from './originesincendie/OriginesIncendie';
import {OriginesIncendieCouverture} from './originesincendie/Couverture';
import {SixDirections, SIXDIRECTIONS_FRAMES} from './sixdirections/SixDirections';
import {SixDirectionsCouverture} from './sixdirections/Couverture';
import {MiTemps, MITEMPS_FRAMES} from './mitemps/MiTemps';
import {DemarcheQualite, DEMARCHEQUALITE_FRAMES} from './demarchequalite/DemarcheQualite';
import {ZeroAlcool, ZEROALCOOL_FRAMES} from './zeroalcool/ZeroAlcool';
import {IngenieurQhse, INGENIEURQHSE_FRAMES} from './ingenieurqhse/IngenieurQhse';
import {EpiEpcGuide, EPIEPCGUIDE_FRAMES} from './epiepc/EpiEpc';
import {Verites, VERITES_FRAMES} from './verites/Verites';
import {QuartHeure, QUARTHEURE_FRAMES} from './quartheure/QuartHeure';
import {Causerie, CAUSERIE_FRAMES} from './causerie/Causerie';
import {Codification, CODIFICATION_FRAMES} from './codification/Codification';
import {Smi, SMI_FRAMES} from './smi/Smi';
import {ChefQhse, CHEFQHSE_FRAMES} from './chefqhse/ChefQhse';
import {SeptM, SEPTM_FRAMES} from './septm/SeptM';
import {Specialiser, SPECIALISER_FRAMES} from './specialiser/Specialiser';
import {CinqPourquoi, CINQPOURQUOI_FRAMES} from './cinqpourquoi/CinqPourquoi';
import {OutilsQualite, OUTILSQUALITE_FRAMES} from './outilsqualite/OutilsQualite';
import {Toolbox, TOOLBOX_FRAMES} from './toolbox/Toolbox';
import {MgmtIntegre, MGMTINTEGRE_FRAMES} from './mgmtintegre/MgmtIntegre';
import {Indicateurs, INDICATEURS_FRAMES} from './indicateurs/Indicateurs';
import {FichePoste, FICHEPOSTE_FRAMES} from './fichePoste/FichePoste';
import {ImplIso, IMPLISO_FRAMES} from './implIso/ImplIso';
import {Jsa, JSA_FRAMES} from './jsa/Jsa';
import {TdbQhse, TDB_FRAMES} from './tdbQhse/TdbQhse';
import {Kpi12, KPI12_FRAMES} from './kpi12/Kpi12';
import {PlanAction, PLANACTION_FRAMES} from './planAction/PlanAction';
import {TroisIso, TROISISO_FRAMES} from './troisIso/TroisIso';
import {Haccp, HACCP_FRAMES} from './haccp/Haccp';
import {Coordo, COORDO_FRAMES} from './coordo/Coordo';
import {Assistant, ASSISTANT_FRAMES} from './assistant/Assistant';
import {Animateur, ANIMATEUR_FRAMES} from './animateur/Animateur';
import {Acronymes, ACRONYMES_FRAMES} from './acronymes/Acronymes';
import {AcroSecu, ACROSECU_FRAMES} from './acrosecu/AcroSecu';
import {ProcProc, PROCPROC_FRAMES} from './procProc/ProcProc';
import {IdProc, IDPROC_FRAMES} from './idProc/IdProc';
import {ProcVs, PROCVS_FRAMES} from './procVs/ProcVs';
import {Durab, DURAB_FRAMES} from './durab/Durab';
import {AiprAtex, AIPRATEX_FRAMES} from './aiprAtex/AiprAtex';
import {Deming, DEMING_FRAMES} from './deming/Deming';
import {AccInc, ACCINC_FRAMES} from './accInc/AccInc';
import {SecuInd, SECUIND_FRAMES} from './secuInd/SecuInd';
import {PlanHse, PLANHSE_FRAMES} from './planHse/PlanHse';
import {Pouls, POULS_FRAMES} from './pouls/Pouls';
import {DeclAt, DECLAT_FRAMES} from './declAt/DeclAt';
import {TdbPilot, TDBPILOT_FRAMES} from './tdbPilot/TdbPilot';
import {DangerSit, DANGERSIT_FRAMES} from './dangerSit/DangerSit';
import {ArbreCauses, ARBRECAUSES_FRAMES} from './arbreCauses/ArbreCauses';
import {Amputation, AMPUTATION_FRAMES} from './amputation/Amputation';
import {Echafaudage, ECHAF_FRAMES} from './echafaudage/Echafaudage';
import {Iso14001, ISO14001_FRAMES} from './iso14001/Iso14001';
import {AccueilSecu, ACCUEIL_FRAMES} from './accueilSecu/AccueilSecu';
import {IsoAfrique, ISOAFR_FRAMES} from './isoAfrique/IsoAfrique';
import {Ohsas, OHSAS_FRAMES} from './ohsas/Ohsas';
import {IfsBrc, IFSBRC_FRAMES} from './ifsBrc/IfsBrc';
import {EntretienHse, ENTRETIEN_FRAMES} from './entretienHse/EntretienHse';
import {NormesIso, NORMESISO_FRAMES} from './normesIso/NormesIso';
import {Zones3, ZONES3_FRAMES} from './zones3/Zones3';
import {Qhse2, QHSE2_FRAMES} from './qhse2/Qhse2';
import {VendrediBilan, VENDREDI_FRAMES} from './vendrediBilan/VendrediBilan';
import {NeufPrincipes, NEUF_FRAMES} from './neufPrincipes/NeufPrincipes';
import {Caidat2, CAIDAT_FRAMES} from './caidat/Caidat';
import {PermisTravail, PERMIS_FRAMES} from './permisTravail/PermisTravail';
import {Responsabilite2, RESPONSABILITE_FRAMES} from './responsabilite/Responsabilite';
import {CartoRisques, CARTO_FRAMES} from './cartoRisques/CartoRisques';
import {EnqueteIshikawa, ENQUETE_FRAMES} from './enqueteIshikawa/EnqueteIshikawa';
import {InfluenceQhse, INFLUENCE_FRAMES} from './influenceQhse/InfluenceQhse';
import {VingtOutils, VINGT_FRAMES} from './vingtOutils/VingtOutils';
import {HeuresSansAcc, HEURES_FRAMES} from './heuresSansAcc/HeuresSansAcc';
import {MaturitePrev, MATURITE_FRAMES} from './maturitePrev/MaturitePrev';
import {IsoPerf, ISOPERF_FRAMES} from './isoPerf/IsoPerf';
import {Metrologie, METRO_FRAMES} from './metrologie/Metrologie';
import {DevoirAlerte, ALERTE_FRAMES} from './devoirAlerte/DevoirAlerte';
import {MetroIso, METROISO_FRAMES} from './metroIso/MetroIso';
import {MetroIsoPlan, METROPLAN_FRAMES} from './metroIso/MetroIsoPlan';
import {DiagQhse, DIAG_FRAMES} from './diagQhse/DiagQhse';
import {SystemeQsse, SYSQSSE_FRAMES} from './systemeQsse/SystemeQsse';
import {SiglesQhse, SIGLES_FRAMES} from './siglesQhse/SiglesQhse';
import {Soudure, SOUDURE_FRAMES} from './soudure/Soudure';
import {ReglesOr, REGLES_FRAMES} from './reglesOr/ReglesOr';
import {ChefOrchestre, ORCHESTRE_FRAMES} from './chefOrchestre/ChefOrchestre';
import {SuperviseurHse, SUPERVISEUR_FRAMES} from './superviseurHse/SuperviseurHse';
import {Iso45001Active, ISO45001A_FRAMES} from './iso45001Active/Iso45001Active';
import {QuaranteDevoirs, DEVOIRS_FRAMES} from './quaranteDevoirs/QuaranteDevoirs';
import {ToolboxCondense, TOOLBOXC_FRAMES} from './toolboxCondense/ToolboxCondense';
import {ChutesPlainPied, CHUTES_FRAMES} from './chutesPlainPied/ChutesPlainPied';
import {AtmpEcosysteme, ATMP_FRAMES} from './atmpEcosysteme/AtmpEcosysteme';
import {AffichagesOblig, AFFICH_FRAMES} from './affichagesOblig/AffichagesOblig';
import {LangageDg, LANGAGE_FRAMES} from './langageDg/LangageDg';
import {PremierEmploi, PREMIER_FRAMES} from './premierEmploi/PremierEmploi';
import {CafeHse, CAFE_FRAMES} from './cafeHse/CafeHse';
import {NormesIsac, NORMES_ISAC_FRAMES} from './normesIsac/NormesIsac';
import {EquipeIsac, EQUIPE_ISAC_FRAMES} from './equipeIsac/EquipeIsac';
import {Kaizen, KAIZEN_FRAMES} from './kaizen/Kaizen';
import {PlansPrevention, PLANS_PREV_FRAMES} from './plansPrev/PlansPrevention';
import {OutilsStrat, OUTILS_STRAT_FRAMES} from './outilsStrat/OutilsStrat';
import {SmartMethode, SMART_FRAMES} from './smartMethode/SmartMethode';
import {Amdec, AMDEC_FRAMES} from './amdec/Amdec';
import {CinqPourquoiMetro, CINQ_POURQUOI_METRO_FRAMES} from './cinqPourquoiMetro/CinqPourquoiMetro';
import {IshikawaMetro, ISHIKAWA_METRO_FRAMES} from './ishikawaMetro/IshikawaMetro';
import {QualiteOutilsMetro, QUALITE_OUTILS_METRO_FRAMES} from './qualiteOutilsMetro/QualiteOutilsMetro';
import {PiliersPrevMetro, PILIERS_PREV_METRO_FRAMES} from './piliersPrevMetro/PiliersPrevMetro';
import {PiliersTerrainMetro, PILIERS_TERRAIN_METRO_FRAMES} from './piliersTerrainMetro/PiliersTerrainMetro';
import {SainSaufMetro, SAIN_SAUF_METRO_FRAMES} from './sainSaufMetro/SainSaufMetro';
import {BonOutilMetro, BON_OUTIL_METRO_FRAMES} from './bonOutilMetro/BonOutilMetro';
import {EdificeIsoMetro, EDIFICE_ISO_METRO_FRAMES} from './edificeIsoMetro/EdificeIsoMetro';
import {AnimTerrainMetro, ANIM_TERRAIN_METRO_FRAMES} from './animTerrainMetro/AnimTerrainMetro';
import {PlanPrevEtapes, PLAN_PREV_ETAPES_FRAMES} from './planPrevEtapes/PlanPrevEtapes';
import {DangerRisqueMetro, DANGER_RISQUE_METRO_FRAMES} from './dangerRisqueMetro/DangerRisqueMetro';
import {SecuriteRegleeGeree, SECURITE_REGLEE_GEREE_FRAMES} from './securiteRegleeGeree/SecuriteRegleeGeree';
import {JsaMetro, JSA_METRO_FRAMES} from './jsaMetro/JsaMetro';
import {SwiftMetro, SWIFT_METRO_FRAMES} from './swiftMetro/SwiftMetro';
import {ParetoMetro, PARETO_METRO_FRAMES} from './paretoMetro/ParetoMetro';
import {TaprootMetro, TAPROOT_METRO_FRAMES} from './taprootMetro/TaprootMetro';
import {RhseMetro, RHSE_METRO_FRAMES} from './rhseMetro/RhseMetro';
import {MissionsMetro, MISSIONS_METRO_FRAMES} from './missionsMetro/MissionsMetro';
import {PrincipesMetro, PRINCIPES_METRO_FRAMES} from './principesMetro/PrincipesMetro';
import {EvalRisquesMetro, EVAL_RISQUES_METRO_FRAMES} from './evalRisquesMetro/EvalRisquesMetro';
import {Audit13Metro, AUDIT13_METRO_FRAMES} from './audit13Metro/Audit13Metro';
import {CauseriesMetro, CAUSERIES_METRO_FRAMES} from './causeriesMetro/CauseriesMetro';
import {PartiesMetro, PARTIES_METRO_FRAMES} from './partiesMetro/PartiesMetro';
import {FlashInfoMetro, FLASH_INFO_METRO_FRAMES} from './flashInfoMetro/FlashInfoMetro';
import {FoudreMetro, FOUDRE_METRO_FRAMES} from './foudreMetro/FoudreMetro';
import {ChallengesMetro, CHALLENGES_METRO_FRAMES} from './challengesMetro/ChallengesMetro';
import {IsoQuinzeMetro, ISO_QUINZE_METRO_FRAMES} from './isoQuinzeMetro/IsoQuinzeMetro';
import {IsoQuinze3D, ISO_QUINZE_3D_FRAMES} from './isoQuinze3D/IsoQuinze3D';
import {IsoQuinzeSub, ISO_QUINZE_SUB_FRAMES} from './isoQuinzeSub/IsoQuinzeSub';
import {IsoQuinzeCartes, ISO_QUINZE_CARTES_FRAMES} from './isoQuinzeCartes/IsoQuinzeCartes';
import {IsoQuinzeCarte, ISO_QUINZE_CARTE_FRAMES} from './isoQuinzeCarte/IsoQuinzeCarte';
import {Matrice44Metro, MATRICE44_METRO_FRAMES} from './matrice44Metro/Matrice44Metro';
import {HazidMetro, HAZID_METRO_FRAMES} from './hazidMetro/HazidMetro';
import {AprMetro, APR_METRO_FRAMES} from './aprMetro/AprMetro';
import {HazopMetro, HAZOP_METRO_FRAMES} from './hazopMetro/HazopMetro';
import {AmdecMetro, AMDEC_METRO_FRAMES} from './amdecMetro/AmdecMetro';
import {WhatIfMetro, WHATIF_METRO_FRAMES} from './whatIfMetro/WhatIfMetro';
import {SwiftTechMetro, SWIFT_TECH_METRO_FRAMES} from './swiftTechMetro/SwiftTechMetro';
import {JsaAstMetro, JSA_AST_METRO_FRAMES} from './jsaAstMetro/JsaAstMetro';
import {FtaMetro, FTA_METRO_FRAMES} from './ftaMetro/FtaMetro';
import {EtaMetro, ETA_METRO_FRAMES} from './etaMetro/EtaMetro';
import {SiglesMetro, SIGLES_METRO_FRAMES} from './siglesMetro/SiglesMetro';
import {IsoQuinzeRouleau, ISO_ROULEAU_FRAMES} from './isoQuinzeRouleau/IsoQuinzeRouleau';
import {Recit14001, RECIT14001_FRAMES} from './recit14001/Recit14001';
import {Pub14001Carre, Pub14001Vertical, PUB14001_FRAMES} from './pub14001/Pub14001';
import {Negligences, NEGLIGENCES_FRAMES} from './negligences/Negligences';
import {AiprAtexMetro, AIPR_ATEX_METRO_FRAMES} from './aiprAtexMetro/AiprAtexMetro';
import {MethodesRisquesMetro, MethodesRisquesYoutube, METHODES_RISQUES_METRO_FRAMES} from './methodesRisquesMetro/MethodesRisquesMetro';
import {ProgrammeQhseMetro, PROGRAMME_QHSE_METRO_FRAMES} from './programmeQhseMetro/ProgrammeQhseMetro';
import {Iso45001Metro, ISO45001_METRO_FRAMES} from './iso45001Metro/Iso45001Metro';
import {InductionSensibilisationMetro, INDUCTION_SENSIB_METRO_FRAMES} from './inductionSensibilisationMetro/InductionSensibilisationMetro';
import {RefresherHseMetro, REFRESHER_HSE_METRO_FRAMES} from './refresherHseMetro/RefresherHseMetro';
import {Iso9001EvolMetro, ISO9001_EVOL_METRO_FRAMES} from './iso9001EvolMetro/Iso9001EvolMetro';
import {SuperviseurHseMetro, SUPERVISEUR_HSE_METRO_FRAMES} from './superviseurHseMetro/SuperviseurHseMetro';
import {SiglesPreventionCylindre, SIGLES_CYLINDRE_FRAMES} from './siglesPreventionCylindre/SiglesPreventionCylindre';
import {PictogrammesSghMetro, PICTOGRAMMES_SGH_METRO_FRAMES} from './pictogrammesSghMetro/PictogrammesSghMetro';
import {SeptPrincipesMetro, SEPT_PRINCIPES_METRO_FRAMES} from './septPrincipesMetro/SeptPrincipesMetro';
import {OutilsAmeliorationMetro, OUTILS_AMELIORATION_METRO_FRAMES} from './outilsAmeliorationMetro/OutilsAmeliorationMetro';
import {SiglesQhseMetro, SIGLES_QHSE_METRO_FRAMES} from './siglesQhseMetro/SiglesQhseMetro';
import {SwotMatriceMetro, SWOT_MATRICE_METRO_FRAMES} from './swotMatriceMetro/SwotMatriceMetro';
import {NormesClimatMetro, NORMES_CLIMAT_METRO_FRAMES} from './normesClimatMetro/NormesClimatMetro';
import {InducDeducMetro, INDUC_DEDUC_METRO_FRAMES} from './inducDeducMetro/InducDeducMetro';
import {PlanEvacuationMetro, PLAN_EVACUATION_METRO_FRAMES} from './planEvacuationMetro/PlanEvacuationMetro';
import {LoisInvisiblesMetro, LOIS_INVISIBLES_METRO_FRAMES} from './loisInvisiblesMetro/LoisInvisiblesMetro';
import {SuperviseurQhseMetro, SUPERVISEUR_QHSE_METRO_FRAMES} from './superviseurQhseMetro/SuperviseurQhseMetro';
import {GestionMatriceMetro, GESTION_MATRICE_METRO_FRAMES} from './gestionMatriceMetro/GestionMatriceMetro';
import {VingtEtapesIsoMetro, VINGT_ETAPES_ISO_METRO_FRAMES} from './vingtEtapesIsoMetro/VingtEtapesIsoMetro';
import {IntegrationQseMetro, INTEGRATION_QSE_METRO_FRAMES} from './integrationQseMetro/IntegrationQseMetro';
import {TmsMetro, TMS_METRO_FRAMES} from './tmsMetro/TmsMetro';
import {PolitiqueSstMetro, POLITIQUE_SST_METRO_FRAMES} from './politiqueSstMetro/PolitiqueSstMetro';
import {PestelMetro, PESTEL_METRO_FRAMES} from './pestelMetro/PestelMetro';
import {BenchmarkingMetro, BENCHMARKING_METRO_FRAMES} from './benchmarkingMetro/BenchmarkingMetro';
import {AuditInterneMetro, AUDIT_INTERNE_METRO_FRAMES} from './auditInterneMetro/AuditInterneMetro';
import {PolitiqueSmiMetro, POLITIQUE_SMI_METRO_FRAMES} from './politiqueSmiMetro/PolitiqueSmiMetro';
import {DuerpMetro, DUERP_METRO_FRAMES} from './duerpMetro/DuerpMetro';
import {Iso26000Metro, ISO26000_METRO_FRAMES} from './iso26000Metro/Iso26000Metro';
import {AuditCertifMetro, AUDIT_CERTIF_METRO_FRAMES} from './auditCertifMetro/AuditCertifMetro';
import {ProcessusMetro, PROCESSUS_METRO_FRAMES} from './processusMetro/ProcessusMetro';
import {RapportHebdoMetro, RAPPORT_HEBDO_METRO_FRAMES} from './rapportHebdoMetro/RapportHebdoMetro';
import {NormesIsoMetro, NORMES_ISO_METRO_FRAMES} from './normesIsoMetro/NormesIsoMetro';
import {PorterMetro, PORTER_METRO_FRAMES} from './porterMetro/PorterMetro';
import {PdcaMetro, PDCA_METRO_FRAMES} from './pdcaMetro/PdcaMetro';
import {SevenSMetro, SEVENS_METRO_FRAMES} from './sevenSMetro/SevenSMetro';
import {AnsoffMetro, ANSOFF_METRO_FRAMES} from './ansoffMetro/AnsoffMetro';
import {DangerOuRisqueMetro, DANGER_OU_RISQUE_METRO_FRAMES} from './dangerOuRisqueMetro/DangerOuRisqueMetro';
import {HuitPermisMetro, HUIT_PERMIS_METRO_FRAMES} from './huitPermisMetro/HuitPermisMetro';
import {TortueMetro, TORTUE_METRO_FRAMES} from './tortueMetro/TortueMetro';
import {RseMethodesMetro, RSE_METHODES_METRO_FRAMES} from './rseMethodesMetro/RseMethodesMetro';
import {CharteQualiteMetro, CHARTE_QUALITE_METRO_FRAMES} from './charteQualiteMetro/CharteQualiteMetro';
import {CinqSMetro, CINQ_S_METRO_FRAMES} from './cinqSMetro/CinqSMetro';
import {ProcedureQhseMetro, PROCEDURE_QHSE_METRO_FRAMES} from './procedureQhseMetro/ProcedureQhseMetro';
import {PrincipesPreventionMetro, PRINCIPES_PREVENTION_METRO_FRAMES} from './principesPreventionMetro/PrincipesPreventionMetro';
import {IsoMoteurMetro, ISO_MOTEUR_METRO_FRAMES} from './isoMoteurMetro/IsoMoteurMetro';
import {RisqueBrutNetMetro, RISQUE_BRUT_NET_METRO_FRAMES} from './risqueBrutNetMetro/RisqueBrutNetMetro';
import {SwotRecordMetro, SWOT_RECORD_METRO_FRAMES} from './swotRecordMetro/SwotRecordMetro';
import {DangerRecordMetro, DANGER_RECORD_METRO_FRAMES} from './dangerRecordMetro/DangerRecordMetro';
import {IshikawaRecordMetro, ISHIKAWA_RECORD_METRO_FRAMES} from './ishikawaRecordMetro/IshikawaRecordMetro';
import {TroisBRecordMetro, TROIS_B_RECORD_METRO_FRAMES} from './troisBRecordMetro/TroisBRecordMetro';
import {RespQhseRecordMetro, RESP_QHSE_RECORD_METRO_FRAMES} from './respQhseRecordMetro/RespQhseRecordMetro';
import {MatriceRecordMetro, MATRICE_RECORD_METRO_FRAMES} from './matriceRecordMetro/MatriceRecordMetro';
import {AnimateurHseRecord, ANIMATEUR_HSE_RECORD_FRAMES} from './animateurHseRecord/AnimateurHseRecord';
import {DemarchePreventionHse, DEMARCHE_PREVENTION_HSE_FRAMES} from './demarchePreventionHse/DemarchePreventionHse';
import {ActeursPreventionHse, ACTEURS_PREVENTION_HSE_FRAMES} from './acteursPreventionHse/ActeursPreventionHse';
import {ManutentionMetro, MANUTENTION_METRO_FRAMES} from './manutentionMetro/ManutentionMetro';
import {PresqueAccidentMetro, PRESQUE_ACCIDENT_METRO_FRAMES} from './presqueAccidentMetro/PresqueAccidentMetro';
import {ResponsabilitePenaleMetro, RESPONSABILITE_PENALE_METRO_FRAMES} from './responsabilitePenaleMetro/ResponsabilitePenaleMetro';
import {ReglesOrPapier, REGLES_OR_PAPIER_FRAMES} from './reglesOrPapier/ReglesOrPapier';
import {PomodoroMetro, POMODORO_METRO_FRAMES} from './pomodoroMetro/PomodoroMetro';
import {PriseDePosteMetro, PRISE_DE_POSTE_METRO_FRAMES} from './priseDePosteMetro/PriseDePosteMetro';
import {DixOutilsQhseMetro, DIX_OUTILS_QHSE_METRO_FRAMES} from './dixOutilsQhseMetro/DixOutilsQhseMetro';
import {CoordonnateurHseMetro, COORDONNATEUR_HSE_METRO_FRAMES} from './coordonnateurHseMetro/CoordonnateurHseMetro';
import {CriteresSmiMetro, CRITERES_SMI_METRO_FRAMES} from './criteresSmiMetro/CriteresSmiMetro';
import {AmdecCinqEtapesMetro, AMDEC_CINQ_ETAPES_METRO_FRAMES} from './amdecCinqEtapes/AmdecCinqEtapesMetro';
import {EisenhowerMetro, EISENHOWER_METRO_FRAMES} from './eisenhowerMetro/EisenhowerMetro';
import {NeufRaisonsRseMetro, NEUF_RAISONS_RSE_METRO_FRAMES} from './neufRaisonsRseMetro/NeufRaisonsRseMetro';
import {QuelOutilQhseMetro, QUEL_OUTIL_QHSE_METRO_FRAMES} from './quelOutilQhseMetro/QuelOutilQhseMetro';
import {QuatorzeOutilsStratMetro, QUATORZE_OUTILS_STRAT_METRO_FRAMES} from './quatorzeOutilsStratMetro/QuatorzeOutilsStratMetro';
import {TdbEpi, TDB_EPI_FRAMES} from './tdbEpi/TdbEpi';
import {LivreIso14001, LIVRE_ISO14001_FRAMES} from './livreIso14001/LivreIso14001';
import {EvalRisquesInterviewMetro, EVAL_RISQUES_INTERVIEW_METRO_FRAMES} from './evalRisquesInterviewMetro/EvalRisquesInterviewMetro';
import {FondationProjetQhseMetro, FONDATION_PROJET_QHSE_METRO_FRAMES} from './fondationProjetQhseMetro/FondationProjetQhseMetro';
import {MatriceConformiteMetro, MATRICE_CONFORMITE_METRO_FRAMES} from './matriceConformiteMetro/MatriceConformiteMetro';
import {VeritesImmuablesQhseMetro, VERITES_IMMUABLES_QHSE_METRO_FRAMES} from './veritesImmuablesQhseMetro/VeritesImmuablesQhseMetro';
import {ExerciceEvacuationMetro, EXERCICE_EVACUATION_METRO_FRAMES} from './exerciceEvacuationMetro/ExerciceEvacuationMetro';
import {AnalyseRisquesTerrainMetro, ANALYSE_RISQUES_TERRAIN_METRO_FRAMES} from './analyseRisquesTerrainMetro/AnalyseRisquesTerrainMetro';
import {IndicateursQhseMetro, INDICATEURS_QHSE_METRO_FRAMES} from './indicateursQhseMetro/IndicateursQhseMetro';
import {SstDangersRisquesMetro, SST_DANGERS_RISQUES_METRO_FRAMES} from './sstDangersRisquesMetro/SstDangersRisquesMetro';
import {MatriceRisquesQhseMetro, MATRICE_RISQUES_QHSE_METRO_FRAMES} from './matriceRisquesQhseMetro/MatriceRisquesQhseMetro';
import {MaitriserQseSmiMetro, MAITRISER_QSE_SMI_METRO_FRAMES} from './maitriserQseSmiMetro/MaitriserQseSmiMetro';
import {QhseInvestissementMetro, QHSE_INVESTISSEMENT_METRO_FRAMES} from './qhseInvestissementMetro/QhseInvestissementMetro';
import {ImpactsAccidentTravailMetro, IMPACTS_ACCIDENT_TRAVAIL_METRO_FRAMES} from './impactsAccidentTravailMetro/ImpactsAccidentTravailMetro';
import {Iso45001ProactiveMetro, ISO45001_PROACTIVE_METRO_FRAMES} from './iso45001ProactiveMetro/Iso45001ProactiveMetro';
import {SstIdealTerrainMetro, SST_IDEAL_TERRAIN_METRO_FRAMES} from './sstIdealTerrainMetro/SstIdealTerrainMetro';
import {QhseDangerStrategieMetro, QHSE_DANGER_STRATEGIE_METRO_FRAMES} from './qhseDangerStrategieMetro/QhseDangerStrategieMetro';
import {PanneauxLangageMetro, PANNEAUX_LANGAGE_METRO_FRAMES} from './panneauxLangageMetro/PanneauxLangageMetro';
import {DuerpEssentielMetro, DUERP_ESSENTIEL_METRO_FRAMES} from './duerpEssentielMetro/DuerpEssentielMetro';
import {PermisDepotageMetro, PERMIS_DEPOTAGE_METRO_FRAMES} from './permisDepotageMetro/PermisDepotageMetro';
import {PiliersSecuriteMetro, PILIERS_SECURITE_METRO_FRAMES} from './piliersSecuriteMetro/PiliersSecuriteMetro';
import {EdificeQhseMetro, EDIFICE_QHSE_METRO_FRAMES} from './edificeQhseMetro/EdificeQhseMetro';
import {EfficaciteSmqMetro, EFFICACITE_SMQ_METRO_FRAMES} from './efficaciteSmqMetro/EfficaciteSmqMetro';
import {DemarcheQualiteMetro, DEMARCHE_QUALITE_METRO_FRAMES, FMT_SECT as DQ_SECT, FMT_OUTRO as DQ_OUTRO} from './demarcheQualiteMetro/DemarcheQualiteMetro';
import {Iso14001PrincipesMetro, ISO14001_PRINCIPES_METRO_FRAMES, FMT_SECT as ENV_SECT, FMT_OUTRO as ENV_OUTRO} from './iso14001PrincipesMetro/Iso14001PrincipesMetro';
import {ConformiteIcpeMetro, CONFORMITE_ICPE_METRO_FRAMES, FMT_SECT as ICPE_SECT, FMT_OUTRO as ICPE_OUTRO} from './conformiteIcpeMetro/ConformiteIcpeMetro';
import {CertificationIso9001Metro, CERTIFICATION_ISO9001_METRO_FRAMES} from './certificationIso9001Metro/CertificationIso9001Metro';
import {TroisTypesProcessusMetro, TROIS_TYPES_PROCESSUS_METRO_FRAMES} from './troisTypesProcessusMetro/TroisTypesProcessusMetro';
import {DefinitionDangerMetro, DEFINITION_DANGER_METRO_FRAMES} from './definitionDangerMetro/DefinitionDangerMetro';
import {DefinitionRisqueMetro, DEFINITION_RISQUE_METRO_FRAMES} from './definitionRisqueMetro/DefinitionRisqueMetro';
import {ErreursDangerRisqueMetro, ERREURS_DANGER_RISQUE_METRO_FRAMES} from './erreursDangerRisqueMetro/ErreursDangerRisqueMetro';
import {EvaluerRisquesEtapesMetro, EVALUER_RISQUES_ETAPES_METRO_FRAMES} from './evaluerRisquesEtapesMetro/EvaluerRisquesEtapesMetro';
import {AnalyseRisquesQhseMetro, ANALYSE_RISQUES_QHSE_METRO_FRAMES} from './analyseRisquesQhseMetro/AnalyseRisquesQhseMetro';
import {DangerVsRisqueMetro, DANGER_VS_RISQUE_METRO_FRAMES} from './dangerVsRisqueMetro/DangerVsRisqueMetro';
import {QhseDefinitionMetro, QHSE_DEFINITION_METRO_FRAMES} from './qhseDefinitionMetro/QhseDefinitionMetro';
import {ProcedureVsInstructionMetro, PROCEDURE_VS_INSTRUCTION_METRO_FRAMES} from './procedureVsInstructionMetro/ProcedureVsInstructionMetro';
import {EvaluationRisquesCotationMetro, EVALUATION_RISQUES_COTATION_METRO_FRAMES} from './evaluationRisquesCotationMetro/EvaluationRisquesCotationMetro';
import {AccidentTravailGraviteMetro, ACCIDENT_TRAVAIL_GRAVITE_METRO_FRAMES} from './accidentTravailGraviteMetro/AccidentTravailGraviteMetro';
import {DocumentsManagerQhseMetro, DOCUMENTS_MANAGER_QHSE_METRO_FRAMES} from './documentsManagerQhseMetro/DocumentsManagerQhseMetro';
import {DuerpPdpPpspsMetro, DUERP_PDP_PPSPS_METRO_FRAMES} from './duerpPdpPpspsMetro/DuerpPdpPpspsMetro';
import {IdentifierDangersMetro, IDENTIFIER_DANGERS_METRO_FRAMES} from './identifierDangersMetro/IdentifierDangersMetro';
import {AuditChantierMetro, AUDIT_CHANTIER_METRO_FRAMES} from './auditChantierMetro/AuditChantierMetro';
import {QhseIphoneMetro, QHSE_IPHONE_METRO_FRAMES} from './qhseIphoneMetro/QhseIphoneMetro';
import {DeployerQhseMetro, DEPLOYER_QHSE_METRO_FRAMES} from './deployerQhseMetro/DeployerQhseMetro';
import {ProQhseZeroMetro, PRO_QHSE_ZERO_METRO_FRAMES} from './proQhseZeroMetro/ProQhseZeroMetro';
import {AnalyseRisquesMetro, ANALYSE_RISQUES_METRO_FRAMES} from './analyseRisquesMetro/AnalyseRisquesMetro';
import {DuerpPremiumMetro, DUERP_PREMIUM_METRO_FRAMES} from './duerpPremiumMetro/DuerpPremiumMetro';
import {PdcaIso9001Metro, PDCA_ISO9001_METRO_FRAMES} from './pdcaIso9001Metro/PdcaIso9001Metro';
import {IndicateursIso9001Metro, INDICATEURS_ISO9001_METRO_FRAMES} from './indicateursIso9001Metro/IndicateursIso9001Metro';
import {DuerpAzMetro, DUERP_AZ_METRO_FRAMES} from './duerpAzMetro/DuerpAzMetro';
import {InspectionSecuriteMetro, INSPECTION_SECURITE_METRO_FRAMES} from './inspectionSecuriteMetro/InspectionSecuriteMetro';
import {InductionHseMetro, INDUCTION_HSE_METRO_FRAMES} from './inductionHseMetro/InductionHseMetro';
import {OutilQhseChoixMetro, OUTIL_QHSE_CHOIX_METRO_FRAMES} from './outilQhseChoixMetro/OutilQhseChoixMetro';
import {SignesCultureFaibleMetro, SIGNES_CULTURE_FAIBLE_METRO_FRAMES} from './signesCultureFaibleMetro/SignesCultureFaibleMetro';
import {ProbabiliteRisqueMetro, PROBABILITE_RISQUE_METRO_FRAMES} from './probabiliteRisqueMetro/ProbabiliteRisqueMetro';
import {GraviteRisqueMetro, GRAVITE_RISQUE_METRO_FRAMES} from './graviteRisqueMetro/GraviteRisqueMetro';
import {QuotidienQhseMetro, QUOTIDIEN_QHSE_METRO_FRAMES} from './quotidienQhseMetro/QuotidienQhseMetro';
import {HuitEtapesQhseMetro, HUIT_ETAPES_QHSE_METRO_FRAMES} from './huitEtapesQhseMetro/HuitEtapesQhseMetro';
import {OutilsEssentielsQhseMetro, OUTILS_ESSENTIELS_QHSE_METRO_FRAMES} from './outilsEssentielsQhseMetro/OutilsEssentielsQhseMetro';
import {EvaluerUnRisqueQhseMetro, EVALUER_UN_RISQUE_QHSE_METRO_FRAMES} from './evaluerUnRisqueQhseMetro/EvaluerUnRisqueQhseMetro';
import {NormeIso9001EssentielMetro, NORME_ISO9001_ESSENTIEL_METRO_FRAMES} from './normeIso9001EssentielMetro/NormeIso9001EssentielMetro';
import {SmiFusionSystemesMetro, SMI_FUSION_SYSTEMES_METRO_FRAMES} from './smiFusionSystemesMetro/SmiFusionSystemesMetro';
import {PolitiqueSmiIntegreMetro, POLITIQUE_SMI_INTEGRE_METRO_FRAMES} from './politiqueSmiIntegreMetro/PolitiqueSmiIntegreMetro';
import {QuatreFonctionsQhseMetro, QUATRE_FONCTIONS_QHSE_METRO_FRAMES} from './quatreFonctionsQhseMetro/QuatreFonctionsQhseMetro';
import {InspectionAuditEnvMetro, INSPECTION_AUDIT_ENV_METRO_FRAMES} from './inspectionAuditEnvMetro/InspectionAuditEnvMetro';
import {PlanPreventionApresMetro, PLAN_PREVENTION_APRES_METRO_FRAMES} from './planPreventionApresMetro/PlanPreventionApresMetro';
import {PresqueAccidentsIgnoresMetro, PRESQUE_ACCIDENTS_IGNORES_METRO_FRAMES} from './presqueAccidentsIgnoresMetro/PresqueAccidentsIgnoresMetro';
import {QuinzeDocumentsQhseMetro, QUINZE_DOCUMENTS_QHSE_METRO_FRAMES} from './quinzeDocumentsQhseMetro/QuinzeDocumentsQhseMetro';
import {PrisePosteQhseMetro, PRISE_POSTE_QHSE_METRO_FRAMES} from './prisePosteQhseMetro/PrisePosteQhseMetro';
import {DeJureDeFactoMetro, DE_JURE_DE_FACTO_METRO_FRAMES} from './deJureDeFactoMetro/DeJureDeFactoMetro';
import {SitesSevesoClassementMetro, SITES_SEVESO_CLASSEMENT_METRO_FRAMES} from './sitesSevesoClassementMetro/SitesSevesoClassementMetro';
import {ReglesContourneesMetro, REGLES_CONTOURNEES_METRO_FRAMES} from './reglesContourneesMetro/ReglesContourneesMetro';
import {ExtincteurEclate, EXTINCTEUR_ECLATE_FRAMES} from './extincteurEclate/ExtincteurEclate';
import {EpiProtectionMetro, EPI_PROTECTION_METRO_FRAMES} from './epiProtectionMetro/EpiProtectionMetro';
import {ReglesContourneesEpureMetro, REGLES_CONTOURNEES_EPURE_METRO_FRAMES} from './reglesContourneesEpureMetro/ReglesContourneesEpureMetro';
import {RealiserAuditChantierEpureMetro, REALISER_AUDIT_CHANTIER_EPURE_METRO_FRAMES} from './realiserAuditChantierEpureMetro/RealiserAuditChantierEpureMetro';
import {IshikawaEpureMetro, ISHIKAWA_EPURE_METRO_FRAMES} from './ishikawaEpureMetro/IshikawaEpureMetro';
import {MethodesRisquesEpureMetro, METHODES_RISQUES_EPURE_METRO_FRAMES} from './methodesRisquesEpureMetro/MethodesRisquesEpureMetro';
import {QhseCompetentEpureMetro, QHSE_COMPETENT_EPURE_METRO_FRAMES} from './qhseCompetentEpureMetro/QhseCompetentEpureMetro';
import {ParetoEpureMetro, PARETO_EPURE_METRO_FRAMES} from './paretoEpureMetro/ParetoEpureMetro';
import {ToolboxDynamiqueMetro, TOOLBOX_DYNAMIQUE_METRO_FRAMES} from './toolboxDynamiqueMetro/ToolboxDynamiqueMetro';
import {NormesIsoEpure, NORMES_ISO_EPURE_FRAMES} from './normesIsoEpure/NormesIsoEpure';
import {GuideIsoEpure, GUIDE_ISO_EPURE_FRAMES} from './guideIsoEpure/GuideIsoEpure';
import {SiglesQhseEpure, SIGLES_QHSE_EPURE_FRAMES} from './siglesQhseEpure/SiglesQhseEpure';
import {FonctionsQhseEpure, FONCTIONS_QHSE_EPURE_FRAMES} from './fonctionsQhseEpure/FonctionsQhseEpure';
import {Pareto8020Epure, PARETO_8020_EPURE_FRAMES} from './pareto8020Epure/Pareto8020Epure';
import {SmiCompletEpure, SMI_COMPLET_EPURE_FRAMES} from './smiCompletEpure/SmiCompletEpure';
import {AuditInspectionEnvEpure, AUDIT_INSPECTION_ENV_EPURE_FRAMES} from './auditInspectionEnvEpure/AuditInspectionEnvEpure';
import {ConformiteJureFactoEpure, CONFORMITE_JURE_FACTO_EPURE_FRAMES} from './conformiteJureFactoEpure/ConformiteJureFactoEpure';
import {CoutNonQualiteEpure, COUT_NON_QUALITE_EPURE_FRAMES} from './coutNonQualiteEpure/CoutNonQualiteEpure';
import {AnalyseAccidentEpure, ANALYSE_ACCIDENT_EPURE_FRAMES} from './analyseAccidentEpure/AnalyseAccidentEpure';
import {AmdecNeufEtapesEpure, AMDEC_NEUF_ETAPES_EPURE_FRAMES} from './amdecNeufEtapesEpure/AmdecNeufEtapesEpure';
import {MissionsServiceQhseEpure, MISSIONS_SERVICE_QHSE_EPURE_FRAMES} from './missionsServiceQhseEpure/MissionsServiceQhseEpure';
import {DangerRisqueDommageEpure, DANGER_RISQUE_DOMMAGE_EPURE_FRAMES} from './dangerRisqueDommageEpure/DangerRisqueDommageEpure';
import {TestPompe3D, TEST_POMPE_3D_FRAMES} from './testPompe3D/TestPompe3D';
import {AccidentIncidentPresqueEpure, ACCIDENT_INCIDENT_PRESQUE_EPURE_FRAMES} from './accidentIncidentPresqueEpure/AccidentIncidentPresqueEpure';
import {IdentifierDangersEpure, IDENTIFIER_DANGERS_EPURE_FRAMES} from './identifierDangersEpure/IdentifierDangersEpure';
import {PreventionRisquesProEpure, PREVENTION_RISQUES_PRO_EPURE_FRAMES} from './preventionRisquesProEpure/PreventionRisquesProEpure';
import {DangerRisqueMaterialise, DANGER_RISQUE_MATERIALISE_FRAMES} from './dangerRisqueMaterialise/DangerRisqueMaterialise';
import {HaccpMaitriseSanitaire, HACCP_MAITRISE_SANITAIRE_FRAMES} from './haccpMaitriseSanitaire/HaccpMaitriseSanitaire';
import {SncTikTok, SNC_TIKTOK_FRAMES} from './sncTikTok/SncTikTok';
import {IshikawaChantier, ISHIKAWA_CHANTIER_FRAMES} from './ishikawaChantier/IshikawaChantier';
import {HierarchieMesuresPrevention, HIERARCHIE_MESURES_PREVENTION_FRAMES} from './hierarchieMesuresPrevention/HierarchieMesuresPrevention';
import {EauJavelMelanges, EAU_JAVEL_MELANGES_FRAMES} from './eauJavelMelanges/EauJavelMelanges';
import {ValeurSecuriteTravailleur, VALEUR_SECURITE_TRAVAILLEUR_FRAMES} from './valeurSecuriteTravailleur/ValeurSecuriteTravailleur';
import {Voeux2027, VOEUX_2027_FRAMES} from './voeux2027/Voeux2027';
import {MetiersHse, METIERS_HSE_FRAMES} from './metiersHse/MetiersHse';
import {CinqPourquoiPremium, CINQ_POURQUOI_PREMIUM_FRAMES} from './cinqPourquoiPremium/CinqPourquoiPremium';
import {PermisFeuVisite, PERMIS_FEU_VISITE_FRAMES} from './permisFeuVisite/PermisFeuVisite';
import {NeufPictogrammesSghMetro, NEUF_PICTOGRAMMES_SGH_METRO_FRAMES} from './neufPictogrammesSghMetro/NeufPictogrammesSghMetro';
import {ManagerQhseRolesMetro, MANAGER_QHSE_ROLES_METRO_FRAMES} from './managerQhseRolesMetro/ManagerQhseRolesMetro';
import {PreventeurSanteSecuriteMetro, PREVENTEUR_SANTE_SECURITE_METRO_FRAMES} from './preventeurSanteSecuriteMetro/PreventeurSanteSecuriteMetro';
import {QuatreVisagesRisquesMetro, QUATRE_VISAGES_RISQUES_METRO_FRAMES} from './quatreVisagesRisquesMetro/QuatreVisagesRisquesMetro';
import {RealiserAuditChantierMetro, REALISER_AUDIT_CHANTIER_METRO_FRAMES} from './realiserAuditChantierMetro/RealiserAuditChantierMetro';
import {PromoParcoursIphoneDemo, DEMO_FRAMES as PROMO_PARCOURS_FRAMES} from './promoParcoursIphone/Demo';
import {PromoParcoursIphoneLong, LONG_FRAMES as PROMO_PARCOURS_LONG_FRAMES} from './promoParcoursIphone/Long';
import {PromoFormationQhse, PROMO_FORMATION_FRAMES} from './promoFormationQhse/PromoFormationQhse';
import {PromoFormationQhsePro, PROMO_FORMATION_PRO_FRAMES} from './promoFormationQhse/PromoFormationQhsePro';
import {TikTokFrame, YouTubeFrame} from './components/FormatWrappers';
import {AccidentTravailMetro, ACCIDENT_TRAVAIL_METRO_FRAMES} from './accidentTravailMetro/AccidentTravailMetro';
import {BanniereFacebook, BANNIERE_FB_FRAMES} from './banniereFacebook/BanniereFacebook';
import {CouvertureFacebook} from './couvertureFacebook/CouvertureFacebook';
import {LigneInvisible, LIGNE_FRAMES} from './ligneInvisible/LigneInvisible';
import {RoleNormes, ROLENORMES_FRAMES} from './rolenormes/RoleNormes';
import {RoleNormesCouverture} from './rolenormes/Couverture';

import {LibraryDemos} from './library-demos';
import {CouvertureTiktok, COUVERTURE_TIKTOK_FRAMES} from './couvertureTiktok/CouvertureTiktok';

export const RemotionRoot: React.FC = () => (
  <>
  <Composition
    id="SuperviseurHSE"
    component={SuperviseurHSE}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={1080}
    height={1920}
  />
  <Composition id="EquipeHSE" component={EquipeHSE} durationInFrames={EQUIPE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="Prevention" component={Prevention} durationInFrames={PREVENTION_FRAMES} fps={FPS} width={1080} height={1920} defaultProps={{placeholders: false}} />
  <Composition id="Iso9001" component={Iso} durationInFrames={ISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AgentSuperviseur" component={Roles} durationInFrames={ROLES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PyramideQHSE" component={PyramideQHSE} durationInFrames={PYRAMIDE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PromoFormationQHSE" component={Promo} durationInFrames={PROMO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DangerRisque" component={DangerRisque} durationInFrames={DANGER_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CharteQualite" component={CharteQualite} durationInFrames={CHARTE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EpiEpc" component={EpiEpc} durationInFrames={EPI_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="InductionHSE" component={InductionHSE} durationInFrames={INDUCTION_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IntegrationHSE" component={IntegrationHSE} durationInFrames={INTEGRATION_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TirantAir" component={TirantAir} durationInFrames={TIRANT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TirantAirCouverture" component={TirantCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="ResponsableQHSE" component={ResponsableQHSE} durationInFrames={RESPONSABLE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ResponsableQHSECouverture" component={ResponsableCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="NormesISO" component={NormesISO} durationInFrames={NORMES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="NormesISOCouverture" component={NormesCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="EspacesConfines" component={EspacesConfines} durationInFrames={CONFINES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EspacesConfinesCouverture" component={ConfinesCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="IncidentAccident" component={IncidentAccident} durationInFrames={INCIDENT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IncidentAccidentCouverture" component={IncidentCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="QseQhse" component={QseQhse} durationInFrames={QHSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PlanPrevention" component={PlanPrevention} durationInFrames={PLAN_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PlanPreventionCouverture" component={PlanPreventionCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="DangerRisque2" component={DangerRisque2} durationInFrames={DANGER2_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DangerRisque2Couverture" component={DangerRisqueCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="Iso2026" component={Iso2026} durationInFrames={ISO26_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="Iso2026Couverture" component={Iso2026Couverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="Ishikawa" component={Ishikawa} durationInFrames={ISHIKAWA_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IshikawaCouverture" component={IshikawaCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="CertificationAccreditation" component={Certification2} durationInFrames={CERTIF_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CertificationAccreditationCouverture" component={CertificationCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="PiegesIso2026" component={Pieges} durationInFrames={PIEGES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PiegesIso2026Partie2Couverture" component={PiegesPartie2Couverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="PodcastStudio" component={PodcastStudio} durationInFrames={PODCAST_FRAMES} fps={FPS} width={1920} height={1080} />
  <Composition id="PodcastVertical" component={PodcastVertical} durationInFrames={PODCAST_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TravailHauteur" component={Hauteur} durationInFrames={HAUTEUR_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TravailHauteurCouverture" component={HauteurCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="RisqueBrutReel" component={RisqueBrut} durationInFrames={RISQUEBRUT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="RisqueBrutReelCouverture" component={RisqueBrutCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="DictionnaireQHSE" component={Dico} durationInFrames={DICO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DictionnaireQHSECouverture" component={DicoCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="SiglesQHSE" component={Vocab} durationInFrames={VOCAB_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="SiglesQHSECouverture" component={VocabCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="ZonesAccidentTravail" component={Zones} durationInFrames={ZONES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ArsenalQHSE" component={Arsenal} durationInFrames={ARSENAL_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ArsenalQHSECouverture" component={ArsenalCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="AnalyseSwot" component={Swot} durationInFrames={SWOT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AnalyseSwotCouverture" component={SwotCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="CinqDocumentsQHSE" component={Docs5} durationInFrames={DOCS5_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CinqDocumentsQHSECouverture" component={Docs5Couverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="IdentificationEvaluation" component={Ident} durationInFrames={IDENT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IdentificationEvaluationCouverture" component={IdentCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="FamillesRisquesSST" component={Familles} durationInFrames={FAMILLES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="FamillesRisquesSSTCouverture" component={FamillesCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="PlsDeuxSecouristes" component={Pls} durationInFrames={PLS_FRAMES} fps={FPS} width={1920} height={1080} />
  <Composition id="DuerpPlanPrevention" component={DuerpPdp} durationInFrames={DUERPPDP_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DuerpPlanPreventionCouverture" component={DuerpPdpCouverture} durationInFrames={91} fps={FPS} width={1080} height={1920} />
  <Composition id="IdentificationEvaluationUi" component={IdentUi} durationInFrames={IDENTUI_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IdentificationEvaluationUiCouverture" component={IdentUiCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="IdentificationEvaluationUiRubalise" component={IdentUiRubalise} durationInFrames={IDENTUI_RUBALISE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EquipeHsePerformante" component={EquipeHse} durationInFrames={EQUIPEHSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EquipeHsePerformanteCouverture" component={EquipeHseCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="TableauBordQhse" component={TableauBord} durationInFrames={TABLEAUBORD_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TableauBordQhseCouverture" component={TableauBordCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="NormeIsoFonctionnement" component={NormeIso} durationInFrames={NORMEISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="NormeIsoFonctionnementCouverture" component={NormeIsoCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="Iso9001Monde" component={Iso9001Monde} durationInFrames={ISO9001MONDE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="Iso9001MondeCouverture" component={Iso9001MondeCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="CompterAccidents" component={CompterAcc} durationInFrames={COMPTERACC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CompterAccidentsCouverture" component={CompterAccCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="AccidentTravailAZ" component={AccidentAZ} durationInFrames={ACCIDENTAZ_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AccidentTravailAZCouverture" component={AccidentAZCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="CertifIsoPourquoi" component={CertifIso} durationInFrames={CERTIFISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CertifIsoPourquoiCouverture" component={CertifIsoCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="GuideIsoTrio" component={GuideIso} durationInFrames={GUIDEISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="GuideIsoTrioCouverture" component={GuideIsoCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="InductionHsePremium" component={InductionHse} durationInFrames={INDUCTIONHSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="InductionHsePremiumCouverture" component={InductionHseCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="HierarchiePrevention" component={HierarchiePrev} durationInFrames={HIERARCHIEPREV_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="HierarchiePreventionCouverture" component={HierarchiePrevCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="PermisDeFeu" component={PermisFeu} durationInFrames={PERMISFEU_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PermisDeFeuCouverture" component={PermisFeuCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="DangerSoudage" component={DangerSoudage} durationInFrames={DANGERSOUDAGE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DangerSoudageCouverture" component={DangerSoudageCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="FeuClasseA" component={FeuClasseA} durationInFrames={FEUCLASSEA_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="FeuClasseACouverture" component={FeuClasseACouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="OriginesIncendie" component={OriginesIncendie} durationInFrames={ORIGINESINCENDIE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="OriginesIncendieCouverture" component={OriginesIncendieCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="SixDirections" component={SixDirections} durationInFrames={SIXDIRECTIONS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="SixDirectionsCouverture" component={SixDirectionsCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="MiTempsTherapeutique" component={MiTemps} durationInFrames={MITEMPS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DemarcheQualite10Etapes" component={DemarcheQualite} durationInFrames={DEMARCHEQUALITE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ZeroAlcool" component={ZeroAlcool} durationInFrames={ZEROALCOOL_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IngenieurQhse" component={IngenieurQhse} durationInFrames={INGENIEURQHSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EpiVsEpcGuide" component={EpiEpcGuide} durationInFrames={EPIEPCGUIDE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TreizeVeritesHse" component={Verites} durationInFrames={VERITES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="QuartHeureSecurite" component={QuartHeure} durationInFrames={QUARTHEURE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CauserieParticipative" component={Causerie} durationInFrames={CAUSERIE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CodificationDocumentsQhse" component={Codification} durationInFrames={CODIFICATION_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="QseIntegreSmi" component={Smi} durationInFrames={SMI_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MissionsResponsableQhse" component={ChefQhse} durationInFrames={CHEFQHSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MethodeDes7M" component={SeptM} durationInFrames={SEPTM_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="SeSpecialiserQhse" component={Specialiser} durationInFrames={SPECIALISER_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MethodeCinqPourquoi" component={CinqPourquoi} durationInFrames={CINQPOURQUOI_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="OutilsMethodesQualite" component={OutilsQualite} durationInFrames={OUTILSQUALITE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ToolboxMeeting" component={Toolbox} durationInFrames={TOOLBOX_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ManagementIntegreQse" component={MgmtIntegre} durationInFrames={MGMTINTEGRE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IndicateursSecurite" component={Indicateurs} durationInFrames={INDICATEURS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="FichePosteFonction" component={FichePoste} durationInFrames={FICHEPOSTE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ImplementationIso" component={ImplIso} durationInFrames={IMPLISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MaitriseJsa" component={Jsa} durationInFrames={JSA_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TableauBordQhseEfficace" component={TdbQhse} durationInFrames={TDB_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DouzeIndicateursQhse" component={Kpi12} durationInFrames={KPI12_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MaitriserPlanActionQhse" component={PlanAction} durationInFrames={PLANACTION_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TroisNormesIsoSimplifiees" component={TroisIso} durationInFrames={TROISISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MaitriserPrpPrpoCcp" component={Haccp} durationInFrames={HACCP_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="RoleCoordinateurHse" component={Coordo} durationInFrames={COORDO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ImpactAssistantHse" component={Assistant} durationInFrames={ASSISTANT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AnimateurHseReflexe" component={Animateur} durationInFrames={ANIMATEUR_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="VocabulaireAcronymesHse" component={Acronymes} durationInFrames={ACRONYMES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AcronymesSecuriteIndustrielle" component={AcroSecu} durationInFrames={ACROSECU_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ProcedureDesProcedures" component={ProcProc} durationInFrames={PROCPROC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IdentifierLesProcessus" component={IdProc} durationInFrames={IDPROC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ProcessusVsProcedure" component={ProcVs} durationInFrames={PROCVS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DurabiliteDecodee" component={Durab} durationInFrames={DURAB_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AiprVsAtex" component={AiprAtex} durationInFrames={AIPRATEX_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="RoueDeDeming" component={Deming} durationInFrames={DEMING_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AccidentIncidentQuasi" component={AccInc} durationInFrames={ACCINC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="SecuriteTravailVsIndustrielle" component={SecuInd} durationInFrames={SECUIND_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="LePlanHse" component={PlanHse} durationInFrames={PLANHSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PriseDePoulsTerrain" component={Pouls} durationInFrames={POULS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DeclarationAccidentTravail" component={DeclAt} durationInFrames={DECLAT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PiloterTableauxDeBordQhse" component={TdbPilot} durationInFrames={TDBPILOT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DangerOuSituationDangereuse" component={DangerSit} durationInFrames={DANGERSIT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ArbreDesCauses" component={ArbreCauses} durationInFrames={ARBRECAUSES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AmputationGuideCrise" component={Amputation} durationInFrames={AMPUTATION_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="SecuriteEchafaudages" component={Echafaudage} durationInFrames={ECHAF_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AspectsIso14001Cotation" component={Iso14001} durationInFrames={ISO14001_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AccueilSecuriteSite" component={AccueilSecu} durationInFrames={ACCUEIL_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="Iso9001AfriqueOuest" component={IsoAfrique} durationInFrames={ISOAFR_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="OhsasVsIso45001" component={Ohsas} durationInFrames={OHSAS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MandatInvisibleIfsBrc" component={IfsBrc} durationInFrames={IFSBRC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ReussirEntretienHse" component={EntretienHse} durationInFrames={ENTRETIEN_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseNormesIso" component={NormesIso} durationInFrames={NORMESISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseTroisZones" component={Zones3} durationInFrames={ZONES3_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseQseHseQhse" component={Qhse2} durationInFrames={QHSE2_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseVendrediBilan" component={VendrediBilan} durationInFrames={VENDREDI_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseNeufPrincipes" component={NeufPrincipes} durationInFrames={NEUF_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseCaidat" component={Caidat2} durationInFrames={CAIDAT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePermisTravail" component={PermisTravail} durationInFrames={PERMIS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseResponsabilite" component={Responsabilite2} durationInFrames={RESPONSABILITE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseCartoRisques" component={CartoRisques} durationInFrames={CARTO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseEnqueteIshikawa" component={EnqueteIshikawa} durationInFrames={ENQUETE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseInfluenceQhse" component={InfluenceQhse} durationInFrames={INFLUENCE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseVingtOutils" component={VingtOutils} durationInFrames={VINGT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseHeuresSansAcc" component={HeuresSansAcc} durationInFrames={HEURES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseMaturitePrev" component={MaturitePrev} durationInFrames={MATURITE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoPerf" component={IsoPerf} durationInFrames={ISOPERF_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseMetrologie" component={Metrologie} durationInFrames={METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseDevoirAlerte" component={DevoirAlerte} durationInFrames={ALERTE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseMetroIso" component={MetroIso} durationInFrames={METROISO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MetroIsoPlan" component={MetroIsoPlan} durationInFrames={METROPLAN_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseDiagQhse" component={DiagQhse} durationInFrames={DIAG_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSystemeQsse" component={SystemeQsse} durationInFrames={SYSQSSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSiglesQhse" component={SiglesQhse} durationInFrames={SIGLES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSoudure" component={Soudure} durationInFrames={SOUDURE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseReglesOr" component={ReglesOr} durationInFrames={REGLES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseChefOrchestre" component={ChefOrchestre} durationInFrames={ORCHESTRE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSuperviseurHse" component={SuperviseurHse} durationInFrames={SUPERVISEUR_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIso45001Active" component={Iso45001Active} durationInFrames={ISO45001A_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseQuaranteDevoirs" component={QuaranteDevoirs} durationInFrames={DEVOIRS_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseToolbox" component={ToolboxCondense} durationInFrames={TOOLBOXC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseChutesPlainPied" component={ChutesPlainPied} durationInFrames={CHUTES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAtmpEcosysteme" component={AtmpEcosysteme} durationInFrames={ATMP_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAffichagesOblig" component={AffichagesOblig} durationInFrames={AFFICH_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseLangageDg" component={LangageDg} durationInFrames={LANGAGE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePremierEmploi" component={PremierEmploi} durationInFrames={PREMIER_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseCafeHse" component={CafeHse} durationInFrames={CAFE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseNormesIsac" component={NormesIsac} durationInFrames={NORMES_ISAC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseEquipeIsac" component={EquipeIsac} durationInFrames={EQUIPE_ISAC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseKaizen" component={Kaizen} durationInFrames={KAIZEN_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePlansPrevention" component={PlansPrevention} durationInFrames={PLANS_PREV_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseOutilsStrat" component={OutilsStrat} durationInFrames={OUTILS_STRAT_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSmart" component={SmartMethode} durationInFrames={SMART_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAmdec" component={Amdec} durationInFrames={AMDEC_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseCinqPourquoi" component={CinqPourquoiMetro} durationInFrames={CINQ_POURQUOI_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIshikawaMetro" component={IshikawaMetro} durationInFrames={ISHIKAWA_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseQualiteOutilsMetro" component={QualiteOutilsMetro} durationInFrames={QUALITE_OUTILS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePiliersPrevMetro" component={PiliersPrevMetro} durationInFrames={PILIERS_PREV_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePiliersTerrainMetro" component={PiliersTerrainMetro} durationInFrames={PILIERS_TERRAIN_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSainSaufMetro" component={SainSaufMetro} durationInFrames={SAIN_SAUF_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseBonOutilMetro" component={BonOutilMetro} durationInFrames={BON_OUTIL_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseEdificeIsoMetro" component={EdificeIsoMetro} durationInFrames={EDIFICE_ISO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAnimTerrainMetro" component={AnimTerrainMetro} durationInFrames={ANIM_TERRAIN_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePlanPrevEtapes" component={PlanPrevEtapes} durationInFrames={PLAN_PREV_ETAPES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseDangerRisqueMetro" component={DangerRisqueMetro} durationInFrames={DANGER_RISQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSecuriteRegleeGeree" component={SecuriteRegleeGeree} durationInFrames={SECURITE_REGLEE_GEREE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseJsaMetro" component={JsaMetro} durationInFrames={JSA_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSwiftMetro" component={SwiftMetro} durationInFrames={SWIFT_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseParetoMetro" component={ParetoMetro} durationInFrames={PARETO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseTaprootMetro" component={TaprootMetro} durationInFrames={TAPROOT_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseRhseMetro" component={RhseMetro} durationInFrames={RHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseMissionsMetro" component={MissionsMetro} durationInFrames={MISSIONS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePrincipesMetro" component={PrincipesMetro} durationInFrames={PRINCIPES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseEvalRisquesMetro" component={EvalRisquesMetro} durationInFrames={EVAL_RISQUES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAudit13Metro" component={Audit13Metro} durationInFrames={AUDIT13_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseCauseriesMetro" component={CauseriesMetro} durationInFrames={CAUSERIES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePartiesMetro" component={PartiesMetro} durationInFrames={PARTIES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseFlashInfoMetro" component={FlashInfoMetro} durationInFrames={FLASH_INFO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseFoudreMetro" component={FoudreMetro} durationInFrames={FOUDRE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseChallengesMetro" component={ChallengesMetro} durationInFrames={CHALLENGES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoQuinzeMetro" component={IsoQuinzeMetro} durationInFrames={ISO_QUINZE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoQuinze3D" component={IsoQuinze3D} durationInFrames={ISO_QUINZE_3D_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoQuinzeSub" component={IsoQuinzeSub} durationInFrames={ISO_QUINZE_SUB_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoQuinzeCartes" component={IsoQuinzeCartes} durationInFrames={ISO_QUINZE_CARTES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoQuinzeCarte" component={IsoQuinzeCarte} durationInFrames={ISO_QUINZE_CARTE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseMatrice44Metro" component={Matrice44Metro} durationInFrames={MATRICE44_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseHazidMetro" component={HazidMetro} durationInFrames={HAZID_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAprMetro" component={AprMetro} durationInFrames={APR_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseHazopMetro" component={HazopMetro} durationInFrames={HAZOP_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAmdecMetro" component={AmdecMetro} durationInFrames={AMDEC_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseWhatIfMetro" component={WhatIfMetro} durationInFrames={WHATIF_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSwiftTechMetro" component={SwiftTechMetro} durationInFrames={SWIFT_TECH_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseJsaAstMetro" component={JsaAstMetro} durationInFrames={JSA_AST_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseFtaMetro" component={FtaMetro} durationInFrames={FTA_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseEtaMetro" component={EtaMetro} durationInFrames={ETA_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSiglesMetro" component={SiglesMetro} durationInFrames={SIGLES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoQuinzeRouleau" component={IsoQuinzeRouleau} durationInFrames={ISO_ROULEAU_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="RecitIso14001" component={Recit14001} durationInFrames={RECIT14001_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PubIso14001Vertical" component={Pub14001Vertical} durationInFrames={PUB14001_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PubIso14001Carre" component={Pub14001Carre} durationInFrames={PUB14001_FRAMES} fps={FPS} width={1080} height={1080} />
  <Composition id="DecryptageNegligences" component={Negligences} durationInFrames={NEGLIGENCES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAiprAtexMetro" component={AiprAtexMetro} durationInFrames={AIPR_ATEX_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseMethodesRisquesMetro" component={MethodesRisquesMetro} durationInFrames={METHODES_RISQUES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="YoutubeMethodesRisques" component={MethodesRisquesYoutube} durationInFrames={METHODES_RISQUES_METRO_FRAMES} fps={FPS} width={1920} height={1080} />
  <Composition id="CondenseProgrammeQhseMetro" component={ProgrammeQhseMetro} durationInFrames={PROGRAMME_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIso45001Metro" component={Iso45001Metro} durationInFrames={ISO45001_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseInductionSensibilisationMetro" component={InductionSensibilisationMetro} durationInFrames={INDUCTION_SENSIB_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseRefresherHseMetro" component={RefresherHseMetro} durationInFrames={REFRESHER_HSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIso9001EvolMetro" component={Iso9001EvolMetro} durationInFrames={ISO9001_EVOL_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSuperviseurHseMetro" component={SuperviseurHseMetro} durationInFrames={SUPERVISEUR_HSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CylindreSiglesPrevention" component={SiglesPreventionCylindre} durationInFrames={SIGLES_CYLINDRE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePictogrammesSghMetro" component={PictogrammesSghMetro} durationInFrames={PICTOGRAMMES_SGH_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSeptPrincipesMetro" component={SeptPrincipesMetro} durationInFrames={SEPT_PRINCIPES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseOutilsAmeliorationMetro" component={OutilsAmeliorationMetro} durationInFrames={OUTILS_AMELIORATION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSiglesQhseMetro" component={SiglesQhseMetro} durationInFrames={SIGLES_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSwotMatriceMetro" component={SwotMatriceMetro} durationInFrames={SWOT_MATRICE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseNormesClimatMetro" component={NormesClimatMetro} durationInFrames={NORMES_CLIMAT_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseInducDeducMetro" component={InducDeducMetro} durationInFrames={INDUC_DEDUC_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePlanEvacuationMetro" component={PlanEvacuationMetro} durationInFrames={PLAN_EVACUATION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseLoisInvisiblesMetro" component={LoisInvisiblesMetro} durationInFrames={LOIS_INVISIBLES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSuperviseurQhseMetro" component={SuperviseurQhseMetro} durationInFrames={SUPERVISEUR_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseGestionMatriceMetro" component={GestionMatriceMetro} durationInFrames={GESTION_MATRICE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseVingtEtapesIsoMetro" component={VingtEtapesIsoMetro} durationInFrames={VINGT_ETAPES_ISO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIntegrationQseMetro" component={IntegrationQseMetro} durationInFrames={INTEGRATION_QSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseTmsMetro" component={TmsMetro} durationInFrames={TMS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePolitiqueSstMetro" component={PolitiqueSstMetro} durationInFrames={POLITIQUE_SST_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePestelMetro" component={PestelMetro} durationInFrames={PESTEL_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseBenchmarkingMetro" component={BenchmarkingMetro} durationInFrames={BENCHMARKING_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAuditInterneMetro" component={AuditInterneMetro} durationInFrames={AUDIT_INTERNE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePolitiqueSmiMetro" component={PolitiqueSmiMetro} durationInFrames={POLITIQUE_SMI_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseDuerpMetro" component={DuerpMetro} durationInFrames={DUERP_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIso26000Metro" component={Iso26000Metro} durationInFrames={ISO26000_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAuditCertifMetro" component={AuditCertifMetro} durationInFrames={AUDIT_CERTIF_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseProcessusMetro" component={ProcessusMetro} durationInFrames={PROCESSUS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseRapportHebdoMetro" component={RapportHebdoMetro} durationInFrames={RAPPORT_HEBDO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseNormesIsoMetro" component={NormesIsoMetro} durationInFrames={NORMES_ISO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePorterMetro" component={PorterMetro} durationInFrames={PORTER_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePdcaMetro" component={PdcaMetro} durationInFrames={PDCA_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSevenSMetro" component={SevenSMetro} durationInFrames={SEVENS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAnsoffMetro" component={AnsoffMetro} durationInFrames={ANSOFF_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseDangerOuRisqueMetro" component={DangerOuRisqueMetro} durationInFrames={DANGER_OU_RISQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseHuitPermisMetro" component={HuitPermisMetro} durationInFrames={HUIT_PERMIS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseTortueMetro" component={TortueMetro} durationInFrames={TORTUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseRseMethodesMetro" component={RseMethodesMetro} durationInFrames={RSE_METHODES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseCharteQualiteMetro" component={CharteQualiteMetro} durationInFrames={CHARTE_QUALITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseCinqSMetro" component={CinqSMetro} durationInFrames={CINQ_S_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseProcedureQhseMetro" component={ProcedureQhseMetro} durationInFrames={PROCEDURE_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondensePrincipesPreventionMetro" component={PrincipesPreventionMetro} durationInFrames={PRINCIPES_PREVENTION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIsoMoteurMetro" component={IsoMoteurMetro} durationInFrames={ISO_MOTEUR_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseRisqueBrutNetMetro" component={RisqueBrutNetMetro} durationInFrames={RISQUE_BRUT_NET_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseSwotRecordMetro" component={SwotRecordMetro} durationInFrames={SWOT_RECORD_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseDangerRecordMetro" component={DangerRecordMetro} durationInFrames={DANGER_RECORD_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseIshikawaRecordMetro" component={IshikawaRecordMetro} durationInFrames={ISHIKAWA_RECORD_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseTroisBRecordMetro" component={TroisBRecordMetro} durationInFrames={TROIS_B_RECORD_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseRespQhseRecordMetro" component={RespQhseRecordMetro} durationInFrames={RESP_QHSE_RECORD_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseMatriceRecordMetro" component={MatriceRecordMetro} durationInFrames={MATRICE_RECORD_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseAnimateurHseRecord" component={AnimateurHseRecord} durationInFrames={ANIMATEUR_HSE_RECORD_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseDemarchePreventionHse" component={DemarchePreventionHse} durationInFrames={DEMARCHE_PREVENTION_HSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CondenseActeursPreventionHse" component={ActeursPreventionHse} durationInFrames={ACTEURS_PREVENTION_HSE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ManutentionMetro" component={ManutentionMetro} durationInFrames={MANUTENTION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PresqueAccidentMetro" component={PresqueAccidentMetro} durationInFrames={PRESQUE_ACCIDENT_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ResponsabilitePenaleMetro" component={ResponsabilitePenaleMetro} durationInFrames={RESPONSABILITE_PENALE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ReglesOrPapier" component={ReglesOrPapier} durationInFrames={REGLES_OR_PAPIER_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PomodoroMetro" component={PomodoroMetro} durationInFrames={POMODORO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PriseDePosteMetro" component={PriseDePosteMetro} durationInFrames={PRISE_DE_POSTE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DixOutilsQhseMetro" component={DixOutilsQhseMetro} durationInFrames={DIX_OUTILS_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CoordonnateurHseMetro" component={CoordonnateurHseMetro} durationInFrames={COORDONNATEUR_HSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="CriteresSmiMetro" component={CriteresSmiMetro} durationInFrames={CRITERES_SMI_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AmdecCinqEtapesMetro" component={AmdecCinqEtapesMetro} durationInFrames={AMDEC_CINQ_ETAPES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EisenhowerMetro" component={EisenhowerMetro} durationInFrames={EISENHOWER_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="NeufRaisonsRseMetro" component={NeufRaisonsRseMetro} durationInFrames={NEUF_RAISONS_RSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="QuelOutilQhseMetro" component={QuelOutilQhseMetro} durationInFrames={QUEL_OUTIL_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="QuatorzeOutilsStratMetro" component={QuatorzeOutilsStratMetro} durationInFrames={QUATORZE_OUTILS_STRAT_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="TableauBordEpi" component={TdbEpi} durationInFrames={TDB_EPI_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="LivreIso14001" component={LivreIso14001} durationInFrames={LIVRE_ISO14001_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EvalRisquesInterviewMetro" component={EvalRisquesInterviewMetro} durationInFrames={EVAL_RISQUES_INTERVIEW_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="FondationProjetQhseMetro" component={FondationProjetQhseMetro} durationInFrames={FONDATION_PROJET_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MatriceConformiteMetro" component={MatriceConformiteMetro} durationInFrames={MATRICE_CONFORMITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="VeritesImmuablesQhseMetro" component={VeritesImmuablesQhseMetro} durationInFrames={VERITES_IMMUABLES_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ExerciceEvacuationMetro" component={ExerciceEvacuationMetro} durationInFrames={EXERCICE_EVACUATION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="AnalyseRisquesTerrainMetro" component={AnalyseRisquesTerrainMetro} durationInFrames={ANALYSE_RISQUES_TERRAIN_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="IndicateursQhseMetro" component={IndicateursQhseMetro} durationInFrames={INDICATEURS_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="SstDangersRisquesMetro" component={SstDangersRisquesMetro} durationInFrames={SST_DANGERS_RISQUES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MatriceRisquesQhseMetro" component={MatriceRisquesQhseMetro} durationInFrames={MATRICE_RISQUES_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="MaitriserQseSmiMetro" component={MaitriserQseSmiMetro} durationInFrames={MAITRISER_QSE_SMI_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="QhseInvestissementMetro" component={QhseInvestissementMetro} durationInFrames={QHSE_INVESTISSEMENT_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="ImpactsAccidentTravailMetro" component={ImpactsAccidentTravailMetro} durationInFrames={IMPACTS_ACCIDENT_TRAVAIL_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="Iso45001ProactiveMetro" component={Iso45001ProactiveMetro} durationInFrames={ISO45001_PROACTIVE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="SstIdealTerrainMetro" component={SstIdealTerrainMetro} durationInFrames={SST_IDEAL_TERRAIN_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="QhseDangerStrategieMetro" component={QhseDangerStrategieMetro} durationInFrames={QHSE_DANGER_STRATEGIE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PanneauxLangageMetro" component={PanneauxLangageMetro} durationInFrames={PANNEAUX_LANGAGE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="DuerpEssentielMetro" component={DuerpEssentielMetro} durationInFrames={DUERP_ESSENTIEL_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PermisDepotageMetro" component={PermisDepotageMetro} durationInFrames={PERMIS_DEPOTAGE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="PiliersSecuriteMetro" component={PiliersSecuriteMetro} durationInFrames={PILIERS_SECURITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EdificeQhseMetro" component={EdificeQhseMetro} durationInFrames={EDIFICE_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="EfficaciteSmqMetro" component={EfficaciteSmqMetro} durationInFrames={EFFICACITE_SMQ_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DemarcheQualiteMetro" component={DemarcheQualiteMetro} durationInFrames={DEMARCHE_QUALITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DemarcheQualiteMetro-TikTok" component={() => <TikTokFrame C={DemarcheQualiteMetro} />} durationInFrames={DEMARCHE_QUALITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DemarcheQualiteMetro-YouTube" component={() => <YouTubeFrame C={DemarcheQualiteMetro} title="Réussir sa démarche qualité" sub="ÉTAT DES LIEUX · PLAN · ACTIONS · MESURE" sects={DQ_SECT} outro={DQ_OUTRO} />} durationInFrames={DEMARCHE_QUALITE_METRO_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="Iso14001PrincipesMetro" component={Iso14001PrincipesMetro} durationInFrames={ISO14001_PRINCIPES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Iso14001PrincipesMetro-TikTok" component={() => <TikTokFrame C={Iso14001PrincipesMetro} />} durationInFrames={ISO14001_PRINCIPES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Iso14001PrincipesMetro-YouTube" component={() => <YouTubeFrame C={Iso14001PrincipesMetro} title="ISO 14001 : les 5 principes" sub="IDENTIFIER · GÉRER · COMMUNIQUER · INTÉGRER · AMÉLIORER" sects={ENV_SECT} outro={ENV_OUTRO} />} durationInFrames={ISO14001_PRINCIPES_METRO_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="CouvertureTiktok" component={CouvertureTiktok} durationInFrames={COUVERTURE_TIKTOK_FRAMES} fps={FPS} width={1920} height={1080} />
    <Composition id="ConformiteIcpeMetro" component={ConformiteIcpeMetro} durationInFrames={CONFORMITE_ICPE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="CertificationIso9001Metro" component={CertificationIso9001Metro} durationInFrames={CERTIFICATION_ISO9001_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="TroisTypesProcessusMetro" component={TroisTypesProcessusMetro} durationInFrames={TROIS_TYPES_PROCESSUS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DefinitionDangerMetro" component={DefinitionDangerMetro} durationInFrames={DEFINITION_DANGER_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DefinitionRisqueMetro" component={DefinitionRisqueMetro} durationInFrames={DEFINITION_RISQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ErreursDangerRisqueMetro" component={ErreursDangerRisqueMetro} durationInFrames={ERREURS_DANGER_RISQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="EvaluerRisquesEtapesMetro" component={EvaluerRisquesEtapesMetro} durationInFrames={EVALUER_RISQUES_ETAPES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AnalyseRisquesQhseMetro" component={AnalyseRisquesQhseMetro} durationInFrames={ANALYSE_RISQUES_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DangerVsRisqueMetro" component={DangerVsRisqueMetro} durationInFrames={DANGER_VS_RISQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="QhseDefinitionMetro" component={QhseDefinitionMetro} durationInFrames={QHSE_DEFINITION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ProcedureVsInstructionMetro" component={ProcedureVsInstructionMetro} durationInFrames={PROCEDURE_VS_INSTRUCTION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="EvaluationRisquesCotationMetro" component={EvaluationRisquesCotationMetro} durationInFrames={EVALUATION_RISQUES_COTATION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AccidentTravailGraviteMetro" component={AccidentTravailGraviteMetro} durationInFrames={ACCIDENT_TRAVAIL_GRAVITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DocumentsManagerQhseMetro" component={DocumentsManagerQhseMetro} durationInFrames={DOCUMENTS_MANAGER_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DuerpPdpPpspsMetro" component={DuerpPdpPpspsMetro} durationInFrames={DUERP_PDP_PPSPS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="IdentifierDangersMetro" component={IdentifierDangersMetro} durationInFrames={IDENTIFIER_DANGERS_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AuditChantierMetro" component={AuditChantierMetro} durationInFrames={AUDIT_CHANTIER_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="QhseIphoneMetro" component={QhseIphoneMetro} durationInFrames={QHSE_IPHONE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DeployerQhseMetro" component={DeployerQhseMetro} durationInFrames={DEPLOYER_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ProQhseZeroMetro" component={ProQhseZeroMetro} durationInFrames={PRO_QHSE_ZERO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AnalyseRisquesMetro" component={AnalyseRisquesMetro} durationInFrames={ANALYSE_RISQUES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DuerpPremiumMetro" component={DuerpPremiumMetro} durationInFrames={DUERP_PREMIUM_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PdcaIso9001Metro" component={PdcaIso9001Metro} durationInFrames={PDCA_ISO9001_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="IndicateursIso9001Metro" component={IndicateursIso9001Metro} durationInFrames={INDICATEURS_ISO9001_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DuerpAzMetro" component={DuerpAzMetro} durationInFrames={DUERP_AZ_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="InspectionSecuriteMetro" component={InspectionSecuriteMetro} durationInFrames={INSPECTION_SECURITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="InductionHseMetro" component={InductionHseMetro} durationInFrames={INDUCTION_HSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="OutilQhseChoixMetro" component={OutilQhseChoixMetro} durationInFrames={OUTIL_QHSE_CHOIX_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="SignesCultureFaibleMetro" component={SignesCultureFaibleMetro} durationInFrames={SIGNES_CULTURE_FAIBLE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ProbabiliteRisqueMetro" component={ProbabiliteRisqueMetro} durationInFrames={PROBABILITE_RISQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="GraviteRisqueMetro" component={GraviteRisqueMetro} durationInFrames={GRAVITE_RISQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="QuotidienQhseMetro" component={QuotidienQhseMetro} durationInFrames={QUOTIDIEN_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="HuitEtapesQhseMetro" component={HuitEtapesQhseMetro} durationInFrames={HUIT_ETAPES_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="OutilsEssentielsQhseMetro" component={OutilsEssentielsQhseMetro} durationInFrames={OUTILS_ESSENTIELS_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="EvaluerUnRisqueQhseMetro" component={EvaluerUnRisqueQhseMetro} durationInFrames={EVALUER_UN_RISQUE_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="NormeIso9001EssentielMetro" component={NormeIso9001EssentielMetro} durationInFrames={NORME_ISO9001_ESSENTIEL_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="SmiFusionSystemesMetro" component={SmiFusionSystemesMetro} durationInFrames={SMI_FUSION_SYSTEMES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PolitiqueSmiIntegreMetro" component={PolitiqueSmiIntegreMetro} durationInFrames={POLITIQUE_SMI_INTEGRE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="QuatreFonctionsQhseMetro" component={QuatreFonctionsQhseMetro} durationInFrames={QUATRE_FONCTIONS_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="InspectionAuditEnvMetro" component={InspectionAuditEnvMetro} durationInFrames={INSPECTION_AUDIT_ENV_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PlanPreventionApresMetro" component={PlanPreventionApresMetro} durationInFrames={PLAN_PREVENTION_APRES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PresqueAccidentsIgnoresMetro" component={PresqueAccidentsIgnoresMetro} durationInFrames={PRESQUE_ACCIDENTS_IGNORES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="QuinzeDocumentsQhseMetro" component={QuinzeDocumentsQhseMetro} durationInFrames={QUINZE_DOCUMENTS_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PrisePosteQhseMetro" component={PrisePosteQhseMetro} durationInFrames={PRISE_POSTE_QHSE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DeJureDeFactoMetro" component={DeJureDeFactoMetro} durationInFrames={DE_JURE_DE_FACTO_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="SitesSevesoClassementMetro" component={SitesSevesoClassementMetro} durationInFrames={SITES_SEVESO_CLASSEMENT_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ReglesContourneesMetro" component={ReglesContourneesMetro} durationInFrames={REGLES_CONTOURNEES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ExtincteurEclate" component={ExtincteurEclate} durationInFrames={EXTINCTEUR_ECLATE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="EpiProtectionMetro" component={EpiProtectionMetro} durationInFrames={EPI_PROTECTION_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ReglesContourneesEpureMetro" component={ReglesContourneesEpureMetro} durationInFrames={REGLES_CONTOURNEES_EPURE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="RealiserAuditChantierEpureMetro" component={RealiserAuditChantierEpureMetro} durationInFrames={REALISER_AUDIT_CHANTIER_EPURE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="IshikawaEpureMetro" component={IshikawaEpureMetro} durationInFrames={ISHIKAWA_EPURE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="MethodesRisquesEpureMetro" component={MethodesRisquesEpureMetro} durationInFrames={METHODES_RISQUES_EPURE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="QhseCompetentEpureMetro" component={QhseCompetentEpureMetro} durationInFrames={QHSE_COMPETENT_EPURE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ParetoEpureMetro" component={ParetoEpureMetro} durationInFrames={PARETO_EPURE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ToolboxDynamiqueMetro" component={ToolboxDynamiqueMetro} durationInFrames={TOOLBOX_DYNAMIQUE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="NormesIsoEpure" component={NormesIsoEpure} durationInFrames={NORMES_ISO_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="GuideIsoEpure" component={GuideIsoEpure} durationInFrames={GUIDE_ISO_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="SiglesQhseEpure" component={SiglesQhseEpure} durationInFrames={SIGLES_QHSE_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="FonctionsQhseEpure" component={FonctionsQhseEpure} durationInFrames={FONCTIONS_QHSE_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Pareto8020Epure" component={Pareto8020Epure} durationInFrames={PARETO_8020_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="SmiCompletEpure" component={SmiCompletEpure} durationInFrames={SMI_COMPLET_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AuditInspectionEnvEpure" component={AuditInspectionEnvEpure} durationInFrames={AUDIT_INSPECTION_ENV_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ConformiteJureFactoEpure" component={ConformiteJureFactoEpure} durationInFrames={CONFORMITE_JURE_FACTO_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="CoutNonQualiteEpure" component={CoutNonQualiteEpure} durationInFrames={COUT_NON_QUALITE_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AnalyseAccidentEpure" component={AnalyseAccidentEpure} durationInFrames={ANALYSE_ACCIDENT_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AmdecNeufEtapesEpure" component={AmdecNeufEtapesEpure} durationInFrames={AMDEC_NEUF_ETAPES_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="MissionsServiceQhseEpure" component={MissionsServiceQhseEpure} durationInFrames={MISSIONS_SERVICE_QHSE_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DangerRisqueDommageEpure" component={DangerRisqueDommageEpure} durationInFrames={DANGER_RISQUE_DOMMAGE_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="TestPompe3D" component={TestPompe3D} durationInFrames={TEST_POMPE_3D_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="AccidentIncidentPresqueEpure" component={AccidentIncidentPresqueEpure} durationInFrames={ACCIDENT_INCIDENT_PRESQUE_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="IdentifierDangersEpure" component={IdentifierDangersEpure} durationInFrames={IDENTIFIER_DANGERS_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PreventionRisquesProEpure" component={PreventionRisquesProEpure} durationInFrames={PREVENTION_RISQUES_PRO_EPURE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="DangerRisqueMaterialise" component={DangerRisqueMaterialise} durationInFrames={DANGER_RISQUE_MATERIALISE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="HaccpMaitriseSanitaire" component={HaccpMaitriseSanitaire} durationInFrames={HACCP_MAITRISE_SANITAIRE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="SncTikTok" component={SncTikTok} durationInFrames={SNC_TIKTOK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="IshikawaChantier" component={IshikawaChantier} durationInFrames={ISHIKAWA_CHANTIER_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="HierarchieMesuresPrevention" component={HierarchieMesuresPrevention} durationInFrames={HIERARCHIE_MESURES_PREVENTION_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="EauJavelMelanges" component={EauJavelMelanges} durationInFrames={EAU_JAVEL_MELANGES_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ValeurSecuriteTravailleur" component={ValeurSecuriteTravailleur} durationInFrames={VALEUR_SECURITE_TRAVAILLEUR_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="Voeux2027" component={Voeux2027} durationInFrames={VOEUX_2027_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="MetiersHse" component={MetiersHse} durationInFrames={METIERS_HSE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="CinqPourquoiPremium" component={CinqPourquoiPremium} durationInFrames={CINQ_POURQUOI_PREMIUM_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PermisFeuVisite" component={PermisFeuVisite} durationInFrames={PERMIS_FEU_VISITE_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="NeufPictogrammesSghMetro" component={NeufPictogrammesSghMetro} durationInFrames={NEUF_PICTOGRAMMES_SGH_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ManagerQhseRolesMetro" component={ManagerQhseRolesMetro} durationInFrames={MANAGER_QHSE_ROLES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PreventeurSanteSecuriteMetro" component={PreventeurSanteSecuriteMetro} durationInFrames={PREVENTEUR_SANTE_SECURITE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="QuatreVisagesRisquesMetro" component={QuatreVisagesRisquesMetro} durationInFrames={QUATRE_VISAGES_RISQUES_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="RealiserAuditChantierMetro" component={RealiserAuditChantierMetro} durationInFrames={REALISER_AUDIT_CHANTIER_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PromoParcoursIphoneDemo" component={PromoParcoursIphoneDemo} durationInFrames={PROMO_PARCOURS_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PromoParcoursIphoneLong" component={PromoParcoursIphoneLong} durationInFrames={PROMO_PARCOURS_LONG_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PromoFormationQhse" component={PromoFormationQhse} durationInFrames={PROMO_FORMATION_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="PromoFormationQhsePro" component={PromoFormationQhsePro} durationInFrames={PROMO_FORMATION_PRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ConformiteIcpeMetro-TikTok" component={() => <TikTokFrame C={ConformiteIcpeMetro} />} durationInFrames={CONFORMITE_ICPE_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="ConformiteIcpeMetro-YouTube" component={() => <YouTubeFrame C={ConformiteIcpeMetro} title="Conformité ICPE" sub="ENJEUX · RÉGIMES · AUDIT · PLAN D'ACTION" sects={ICPE_SECT} outro={ICPE_OUTRO} />} durationInFrames={CONFORMITE_ICPE_METRO_FRAMES} fps={FPS} width={1920} height={1080} />
  <Composition id="AccidentTravailMetro" component={AccidentTravailMetro} durationInFrames={ACCIDENT_TRAVAIL_METRO_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="BanniereFacebook" component={BanniereFacebook} durationInFrames={BANNIERE_FB_FRAMES} fps={30} width={1640} height={720} />
  <Composition id="BanniereFacebook820" component={BanniereFacebook} durationInFrames={BANNIERE_FB_FRAMES} fps={30} width={820} height={360} />
  <Composition id="CouvertureFacebook" component={CouvertureFacebook} durationInFrames={1} fps={30} width={1640} height={856} defaultProps={{variant: 'A' as const, control: false, t: 1.3}} />
  <Composition id="CouvertureFacebookAnimee" component={CouvertureFacebook} durationInFrames={360} fps={30} width={1640} height={856} defaultProps={{variant: 'C' as const, control: false}} />
  <Composition id="CouvertureFacebookCarree" component={CouvertureFacebook} durationInFrames={360} fps={30} width={1080} height={1080} defaultProps={{variant: 'S' as const, control: false}} />
  <Composition id="LigneInvisible" component={LigneInvisible} durationInFrames={LIGNE_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="RoleNormesIso" component={RoleNormes} durationInFrames={ROLENORMES_FRAMES} fps={FPS} width={1080} height={1920} />
  <Composition id="RoleNormesCouverture" component={RoleNormesCouverture} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <LibraryDemos />
  </>
);
