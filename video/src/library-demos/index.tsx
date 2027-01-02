import React from 'react';
import {Composition} from 'remotion';
import {FPS} from '../theme';
import {Window} from './Window';
import {LangageDg} from '../langageDg/LangageDg';
import {AccueilSecu} from '../accueilSecu/AccueilSecu';
import {PremierEmploi} from '../premierEmploi/PremierEmploi';
import {CafeHse} from '../cafeHse/CafeHse';
import {NormesIsac} from '../normesIsac/NormesIsac';
import {EquipeIsac} from '../equipeIsac/EquipeIsac';
import {Kaizen} from '../kaizen/Kaizen';
import {PlansPrevention} from '../plansPrev/PlansPrevention';
import {OutilsStrat} from '../outilsStrat/OutilsStrat';
import {SmartMethode} from '../smartMethode/SmartMethode';
import {Amdec} from '../amdec/Amdec';
import {CinqPourquoiMetro} from '../cinqPourquoiMetro/CinqPourquoiMetro';
import {IshikawaMetro} from '../ishikawaMetro/IshikawaMetro';
import {QualiteOutilsMetro} from '../qualiteOutilsMetro/QualiteOutilsMetro';
import {PiliersPrevMetro} from '../piliersPrevMetro/PiliersPrevMetro';
import {PiliersTerrainMetro} from '../piliersTerrainMetro/PiliersTerrainMetro';
import {SainSaufMetro} from '../sainSaufMetro/SainSaufMetro';
import {BonOutilMetro} from '../bonOutilMetro/BonOutilMetro';
import {EdificeIsoMetro} from '../edificeIsoMetro/EdificeIsoMetro';
import {AnimTerrainMetro} from '../animTerrainMetro/AnimTerrainMetro';
import {PlanPrevEtapes} from '../planPrevEtapes/PlanPrevEtapes';
import {DangerRisqueMetro} from '../dangerRisqueMetro/DangerRisqueMetro';
import {SecuriteRegleeGeree} from '../securiteRegleeGeree/SecuriteRegleeGeree';
import {JsaMetro} from '../jsaMetro/JsaMetro';
import {SwiftMetro} from '../swiftMetro/SwiftMetro';
import {ParetoMetro} from '../paretoMetro/ParetoMetro';
import {TaprootMetro} from '../taprootMetro/TaprootMetro';
import {RhseMetro} from '../rhseMetro/RhseMetro';
import {MissionsMetro} from '../missionsMetro/MissionsMetro';
import {PrincipesMetro} from '../principesMetro/PrincipesMetro';
import {EvalRisquesMetro} from '../evalRisquesMetro/EvalRisquesMetro';
import {Audit13Metro} from '../audit13Metro/Audit13Metro';
import {CauseriesMetro} from '../causeriesMetro/CauseriesMetro';
import {PartiesMetro} from '../partiesMetro/PartiesMetro';
import {FlashInfoMetro} from '../flashInfoMetro/FlashInfoMetro';
import {FoudreMetro} from '../foudreMetro/FoudreMetro';
import {ChallengesMetro} from '../challengesMetro/ChallengesMetro';
import {IsoQuinzeMetro} from '../isoQuinzeMetro/IsoQuinzeMetro';
import {LigneInvisible} from '../ligneInvisible/LigneInvisible';
import {IsoQuinze3D} from '../isoQuinze3D/IsoQuinze3D';
import {IsoQuinzeSub} from '../isoQuinzeSub/IsoQuinzeSub';
import {IsoQuinzeCartes} from '../isoQuinzeCartes/IsoQuinzeCartes';
import {IsoQuinzeCarte} from '../isoQuinzeCarte/IsoQuinzeCarte';
import {Matrice44Metro} from '../matrice44Metro/Matrice44Metro';
import {HazidMetro} from '../hazidMetro/HazidMetro';
import {AprMetro} from '../aprMetro/AprMetro';
import {HazopMetro} from '../hazopMetro/HazopMetro';
import {AmdecMetro} from '../amdecMetro/AmdecMetro';
import {WhatIfMetro} from '../whatIfMetro/WhatIfMetro';
import {SwiftTechMetro} from '../swiftTechMetro/SwiftTechMetro';
import {JsaAstMetro} from '../jsaAstMetro/JsaAstMetro';
import {FtaMetro} from '../ftaMetro/FtaMetro';
import {EtaMetro} from '../etaMetro/EtaMetro';
import {SiglesMetro} from '../siglesMetro/SiglesMetro';
import {SiglesQhse} from '../siglesQhse/SiglesQhse';
import {IsoQuinzeRouleau} from '../isoQuinzeRouleau/IsoQuinzeRouleau';
import {AiprAtexMetro} from '../aiprAtexMetro/AiprAtexMetro';
import {DeployerQhseMetro} from '../deployerQhseMetro/DeployerQhseMetro';
import {ProQhseZeroMetro} from '../proQhseZeroMetro/ProQhseZeroMetro';
import {AnalyseRisquesMetro} from '../analyseRisquesMetro/AnalyseRisquesMetro';
import {DuerpPremiumMetro} from '../duerpPremiumMetro/DuerpPremiumMetro';
import {PdcaIso9001Metro} from '../pdcaIso9001Metro/PdcaIso9001Metro';
import {IndicateursIso9001Metro} from '../indicateursIso9001Metro/IndicateursIso9001Metro';
import {DuerpAzMetro} from '../duerpAzMetro/DuerpAzMetro';
import {InspectionSecuriteMetro} from '../inspectionSecuriteMetro/InspectionSecuriteMetro';
import {InductionHseMetro} from '../inductionHseMetro/InductionHseMetro';
import {OutilQhseChoixMetro} from '../outilQhseChoixMetro/OutilQhseChoixMetro';
import {SignesCultureFaibleMetro} from '../signesCultureFaibleMetro/SignesCultureFaibleMetro';
import {ProbabiliteRisqueMetro} from '../probabiliteRisqueMetro/ProbabiliteRisqueMetro';
import {GraviteRisqueMetro} from '../graviteRisqueMetro/GraviteRisqueMetro';
import {QuotidienQhseMetro} from '../quotidienQhseMetro/QuotidienQhseMetro';
import {HuitEtapesQhseMetro} from '../huitEtapesQhseMetro/HuitEtapesQhseMetro';
import {OutilsEssentielsQhseMetro} from '../outilsEssentielsQhseMetro/OutilsEssentielsQhseMetro';
import {EvaluerUnRisqueQhseMetro} from '../evaluerUnRisqueQhseMetro/EvaluerUnRisqueQhseMetro';
import {NormeIso9001EssentielMetro} from '../normeIso9001EssentielMetro/NormeIso9001EssentielMetro';
import {QuatreFonctionsQhseMetro} from '../quatreFonctionsQhseMetro/QuatreFonctionsQhseMetro';
import {InspectionAuditEnvMetro} from '../inspectionAuditEnvMetro/InspectionAuditEnvMetro';
import {PlanPreventionApresMetro} from '../planPreventionApresMetro/PlanPreventionApresMetro';
import {PresqueAccidentsIgnoresMetro} from '../presqueAccidentsIgnoresMetro/PresqueAccidentsIgnoresMetro';
import {QuinzeDocumentsQhseMetro} from '../quinzeDocumentsQhseMetro/QuinzeDocumentsQhseMetro';
import {PrisePosteQhseMetro} from '../prisePosteQhseMetro/PrisePosteQhseMetro';
import {DeJureDeFactoMetro} from '../deJureDeFactoMetro/DeJureDeFactoMetro';
import {SitesSevesoClassementMetro} from '../sitesSevesoClassementMetro/SitesSevesoClassementMetro';
import {ReglesContourneesMetro} from '../reglesContourneesMetro/ReglesContourneesMetro';
import {ExtincteurEclate} from '../extincteurEclate/ExtincteurEclate';
import {EpiProtectionMetro} from '../epiProtectionMetro/EpiProtectionMetro';
import {ReglesContourneesEpureMetro} from '../reglesContourneesEpureMetro/ReglesContourneesEpureMetro';
import {IshikawaEpureMetro} from '../ishikawaEpureMetro/IshikawaEpureMetro';
import {MethodesRisquesEpureMetro} from '../methodesRisquesEpureMetro/MethodesRisquesEpureMetro';
import {QhseCompetentEpureMetro} from '../qhseCompetentEpureMetro/QhseCompetentEpureMetro';
import {ParetoEpureMetro} from '../paretoEpureMetro/ParetoEpureMetro';
import {ToolboxDynamiqueMetro} from '../toolboxDynamiqueMetro/ToolboxDynamiqueMetro';
import {NormesIsoEpure} from '../normesIsoEpure/NormesIsoEpure';
import {GuideIsoEpure} from '../guideIsoEpure/GuideIsoEpure';
import {SiglesQhseEpure} from '../siglesQhseEpure/SiglesQhseEpure';
import {FonctionsQhseEpure} from '../fonctionsQhseEpure/FonctionsQhseEpure';
import {Pareto8020Epure} from '../pareto8020Epure/Pareto8020Epure';
import {SmiCompletEpure} from '../smiCompletEpure/SmiCompletEpure';
import {AuditInspectionEnvEpure} from '../auditInspectionEnvEpure/AuditInspectionEnvEpure';
import {ConformiteJureFactoEpure} from '../conformiteJureFactoEpure/ConformiteJureFactoEpure';
import {CoutNonQualiteEpure} from '../coutNonQualiteEpure/CoutNonQualiteEpure';
import {AnalyseAccidentEpure} from '../analyseAccidentEpure/AnalyseAccidentEpure';
import {AmdecNeufEtapesEpure} from '../amdecNeufEtapesEpure/AmdecNeufEtapesEpure';
import {MissionsServiceQhseEpure} from '../missionsServiceQhseEpure/MissionsServiceQhseEpure';
import {DangerRisqueDommageEpure} from '../dangerRisqueDommageEpure/DangerRisqueDommageEpure';
import {TestPompe3D} from '../testPompe3D/TestPompe3D';
import {AccidentIncidentPresqueEpure} from '../accidentIncidentPresqueEpure/AccidentIncidentPresqueEpure';
import {IdentifierDangersEpure} from '../identifierDangersEpure/IdentifierDangersEpure';
import {PreventionRisquesProEpure} from '../preventionRisquesProEpure/PreventionRisquesProEpure';
import {DangerRisqueMaterialise} from '../dangerRisqueMaterialise/DangerRisqueMaterialise';
import {HaccpMaitriseSanitaire} from '../haccpMaitriseSanitaire/HaccpMaitriseSanitaire';
import {SncTikTok} from '../sncTikTok/SncTikTok';
import {IshikawaChantier} from '../ishikawaChantier/IshikawaChantier';
import {HierarchieMesuresPrevention} from '../hierarchieMesuresPrevention/HierarchieMesuresPrevention';
import {EauJavelMelanges} from '../eauJavelMelanges/EauJavelMelanges';
import {ValeurSecuriteTravailleur} from '../valeurSecuriteTravailleur/ValeurSecuriteTravailleur';
import {Voeux2027} from '../voeux2027/Voeux2027';
import {MetiersHse} from '../metiersHse/MetiersHse';
import {CinqPourquoiPremium} from '../cinqPourquoiPremium/CinqPourquoiPremium';
import {PermisFeuVisite} from '../permisFeuVisite/PermisFeuVisite';
import {NeufPictogrammesSghMetro} from '../neufPictogrammesSghMetro/NeufPictogrammesSghMetro';
import {ManagerQhseRolesMetro} from '../managerQhseRolesMetro/ManagerQhseRolesMetro';
import {PreventeurSanteSecuriteMetro} from '../preventeurSanteSecuriteMetro/PreventeurSanteSecuriteMetro';
import {QuatreVisagesRisquesMetro} from '../quatreVisagesRisquesMetro/QuatreVisagesRisquesMetro';
import {RealiserAuditChantierMetro} from '../realiserAuditChantierMetro/RealiserAuditChantierMetro';
import {MethodesRisquesMetro} from '../methodesRisquesMetro/MethodesRisquesMetro';
import {ProgrammeQhseMetro} from '../programmeQhseMetro/ProgrammeQhseMetro';
import {Iso45001Metro} from '../iso45001Metro/Iso45001Metro';
import {InductionSensibilisationMetro} from '../inductionSensibilisationMetro/InductionSensibilisationMetro';
import {RefresherHseMetro} from '../refresherHseMetro/RefresherHseMetro';
import {Iso9001EvolMetro} from '../iso9001EvolMetro/Iso9001EvolMetro';
import {SuperviseurHseMetro} from '../superviseurHseMetro/SuperviseurHseMetro';
import {SiglesPreventionCylindre} from '../siglesPreventionCylindre/SiglesPreventionCylindre';
import {PictogrammesSghMetro} from '../pictogrammesSghMetro/PictogrammesSghMetro';
import {SeptPrincipesMetro} from '../septPrincipesMetro/SeptPrincipesMetro';
import {OutilsAmeliorationMetro} from '../outilsAmeliorationMetro/OutilsAmeliorationMetro';
import {SiglesQhseMetro} from '../siglesQhseMetro/SiglesQhseMetro';
import {SwotMatriceMetro} from '../swotMatriceMetro/SwotMatriceMetro';
import {NormesClimatMetro} from '../normesClimatMetro/NormesClimatMetro';
import {InducDeducMetro} from '../inducDeducMetro/InducDeducMetro';
import {PlanEvacuationMetro} from '../planEvacuationMetro/PlanEvacuationMetro';
import {LoisInvisiblesMetro} from '../loisInvisiblesMetro/LoisInvisiblesMetro';
import {SuperviseurQhseMetro} from '../superviseurQhseMetro/SuperviseurQhseMetro';
import {GestionMatriceMetro} from '../gestionMatriceMetro/GestionMatriceMetro';
import {VingtEtapesIsoMetro} from '../vingtEtapesIsoMetro/VingtEtapesIsoMetro';
import {IntegrationQseMetro} from '../integrationQseMetro/IntegrationQseMetro';
import {TmsMetro} from '../tmsMetro/TmsMetro';
import {PolitiqueSstMetro} from '../politiqueSstMetro/PolitiqueSstMetro';
import {PestelMetro} from '../pestelMetro/PestelMetro';
import {BenchmarkingMetro} from '../benchmarkingMetro/BenchmarkingMetro';
import {AuditInterneMetro} from '../auditInterneMetro/AuditInterneMetro';
import {PolitiqueSmiMetro} from '../politiqueSmiMetro/PolitiqueSmiMetro';
import {DuerpMetro} from '../duerpMetro/DuerpMetro';
import {Iso26000Metro} from '../iso26000Metro/Iso26000Metro';
import {AuditCertifMetro} from '../auditCertifMetro/AuditCertifMetro';
import {ProcessusMetro} from '../processusMetro/ProcessusMetro';
import {RapportHebdoMetro} from '../rapportHebdoMetro/RapportHebdoMetro';
import {NormesIsoMetro} from '../normesIsoMetro/NormesIsoMetro';
import {PorterMetro} from '../porterMetro/PorterMetro';
import {PdcaMetro} from '../pdcaMetro/PdcaMetro';
import {SevenSMetro} from '../sevenSMetro/SevenSMetro';
import {AnsoffMetro} from '../ansoffMetro/AnsoffMetro';
import {DangerOuRisqueMetro} from '../dangerOuRisqueMetro/DangerOuRisqueMetro';
import {HuitPermisMetro} from '../huitPermisMetro/HuitPermisMetro';
import {TortueMetro} from '../tortueMetro/TortueMetro';
import {RseMethodesMetro} from '../rseMethodesMetro/RseMethodesMetro';
import {CharteQualiteMetro} from '../charteQualiteMetro/CharteQualiteMetro';
import {CinqSMetro} from '../cinqSMetro/CinqSMetro';
import {ProcedureQhseMetro} from '../procedureQhseMetro/ProcedureQhseMetro';
import {PrincipesPreventionMetro} from '../principesPreventionMetro/PrincipesPreventionMetro';
import {IsoMoteurMetro} from '../isoMoteurMetro/IsoMoteurMetro';
import {RisqueBrutNetMetro} from '../risqueBrutNetMetro/RisqueBrutNetMetro';
import {SwotRecordMetro} from '../swotRecordMetro/SwotRecordMetro';
import {DangerRecordMetro} from '../dangerRecordMetro/DangerRecordMetro';
import {IshikawaRecordMetro} from '../ishikawaRecordMetro/IshikawaRecordMetro';
import {TroisBRecordMetro} from '../troisBRecordMetro/TroisBRecordMetro';
import {RespQhseRecordMetro} from '../respQhseRecordMetro/RespQhseRecordMetro';
import {MatriceRecordMetro} from '../matriceRecordMetro/MatriceRecordMetro';
import {AnimateurHseRecord} from '../animateurHseRecord/AnimateurHseRecord';
import {DemarchePreventionHse} from '../demarchePreventionHse/DemarchePreventionHse';
import {ActeursPreventionHse} from '../acteursPreventionHse/ActeursPreventionHse';
import {ManutentionMetro} from '../manutentionMetro/ManutentionMetro';
import {PresqueAccidentMetro} from '../presqueAccidentMetro/PresqueAccidentMetro';
import {ResponsabilitePenaleMetro} from '../responsabilitePenaleMetro/ResponsabilitePenaleMetro';
import {ReglesOrPapier} from '../reglesOrPapier/ReglesOrPapier';
import {PomodoroMetro} from '../pomodoroMetro/PomodoroMetro';
import {PriseDePosteMetro} from '../priseDePosteMetro/PriseDePosteMetro';
import {DixOutilsQhseMetro} from '../dixOutilsQhseMetro/DixOutilsQhseMetro';
import {CoordonnateurHseMetro} from '../coordonnateurHseMetro/CoordonnateurHseMetro';
import {CriteresSmiMetro} from '../criteresSmiMetro/CriteresSmiMetro';
import {AmdecCinqEtapesMetro} from '../amdecCinqEtapes/AmdecCinqEtapesMetro';
import {EisenhowerMetro} from '../eisenhowerMetro/EisenhowerMetro';
import {NeufRaisonsRseMetro} from '../neufRaisonsRseMetro/NeufRaisonsRseMetro';
import {IdentUiRubalise} from '../identui/IdentUiRubalise';
import {QuelOutilQhseMetro} from '../quelOutilQhseMetro/QuelOutilQhseMetro';
import {QuatorzeOutilsStratMetro} from '../quatorzeOutilsStratMetro/QuatorzeOutilsStratMetro';
import {TdbEpi} from '../tdbEpi/TdbEpi';
import {LivreIso14001} from '../livreIso14001/LivreIso14001';
import {EvalRisquesInterviewMetro} from '../evalRisquesInterviewMetro/EvalRisquesInterviewMetro';
import {FondationProjetQhseMetro} from '../fondationProjetQhseMetro/FondationProjetQhseMetro';
import {MatriceConformiteMetro} from '../matriceConformiteMetro/MatriceConformiteMetro';
import {VeritesImmuablesQhseMetro} from '../veritesImmuablesQhseMetro/VeritesImmuablesQhseMetro';
import {ExerciceEvacuationMetro} from '../exerciceEvacuationMetro/ExerciceEvacuationMetro';
import {AnalyseRisquesTerrainMetro} from '../analyseRisquesTerrainMetro/AnalyseRisquesTerrainMetro';
import {IndicateursQhseMetro} from '../indicateursQhseMetro/IndicateursQhseMetro';
import {SstDangersRisquesMetro} from '../sstDangersRisquesMetro/SstDangersRisquesMetro';
import {MatriceRisquesQhseMetro} from '../matriceRisquesQhseMetro/MatriceRisquesQhseMetro';
import {MaitriserQseSmiMetro} from '../maitriserQseSmiMetro/MaitriserQseSmiMetro';
import {QhseInvestissementMetro} from '../qhseInvestissementMetro/QhseInvestissementMetro';
import {ImpactsAccidentTravailMetro} from '../impactsAccidentTravailMetro/ImpactsAccidentTravailMetro';
import {Iso45001ProactiveMetro} from '../iso45001ProactiveMetro/Iso45001ProactiveMetro';
import {SstIdealTerrainMetro} from '../sstIdealTerrainMetro/SstIdealTerrainMetro';
import {QhseDangerStrategieMetro} from '../qhseDangerStrategieMetro/QhseDangerStrategieMetro';
import {PanneauxLangageMetro} from '../panneauxLangageMetro/PanneauxLangageMetro';
import {DuerpEssentielMetro} from '../duerpEssentielMetro/DuerpEssentielMetro';
import {PermisDepotageMetro} from '../permisDepotageMetro/PermisDepotageMetro';
import {AccidentTravailMetro} from '../accidentTravailMetro/AccidentTravailMetro';
import {PiliersSecuriteMetro} from '../piliersSecuriteMetro/PiliersSecuriteMetro';
import {EdificeQhseMetro} from '../edificeQhseMetro/EdificeQhseMetro';
import {EfficaciteSmqMetro} from '../efficaciteSmqMetro/EfficaciteSmqMetro';
import {DemarcheQualiteMetro} from '../demarcheQualiteMetro/DemarcheQualiteMetro';
import {Iso14001PrincipesMetro} from '../iso14001PrincipesMetro/Iso14001PrincipesMetro';
import {ConformiteIcpeMetro} from '../conformiteIcpeMetro/ConformiteIcpeMetro';
import {CertificationIso9001Metro} from '../certificationIso9001Metro/CertificationIso9001Metro';
import {TroisTypesProcessusMetro} from '../troisTypesProcessusMetro/TroisTypesProcessusMetro';
import {DefinitionDangerMetro} from '../definitionDangerMetro/DefinitionDangerMetro';
import {DefinitionRisqueMetro} from '../definitionRisqueMetro/DefinitionRisqueMetro';
import {ErreursDangerRisqueMetro} from '../erreursDangerRisqueMetro/ErreursDangerRisqueMetro';
import {EvaluerRisquesEtapesMetro} from '../evaluerRisquesEtapesMetro/EvaluerRisquesEtapesMetro';
import {AnalyseRisquesQhseMetro} from '../analyseRisquesQhseMetro/AnalyseRisquesQhseMetro';
import {DangerVsRisqueMetro} from '../dangerVsRisqueMetro/DangerVsRisqueMetro';
import {QhseDefinitionMetro} from '../qhseDefinitionMetro/QhseDefinitionMetro';
import {ProcedureVsInstructionMetro} from '../procedureVsInstructionMetro/ProcedureVsInstructionMetro';
import {EvaluationRisquesCotationMetro} from '../evaluationRisquesCotationMetro/EvaluationRisquesCotationMetro';
import {AccidentTravailGraviteMetro} from '../accidentTravailGraviteMetro/AccidentTravailGraviteMetro';
import {DocumentsManagerQhseMetro} from '../documentsManagerQhseMetro/DocumentsManagerQhseMetro';
import {DuerpPdpPpspsMetro} from '../duerpPdpPpspsMetro/DuerpPdpPpspsMetro';
import {IdentifierDangersMetro} from '../identifierDangersMetro/IdentifierDangersMetro';
import {PromoParcoursIphoneDemo} from '../promoParcoursIphone/Demo';
import {AuditChantierMetro} from '../auditChantierMetro/AuditChantierMetro';

// Aperçus de la librairie (library/<section>/<slug>/index.md → demo: Demo-<Slug>).
const s = (sec: number) => Math.round(sec * FPS);
const DEMOS: {id: string; C: React.FC; at: number; dur: number}[] = [
  {id: 'Demo-CapsuleMetroCondense', C: LangageDg, at: 0, dur: 8},
  {id: 'Demo-CouvertureLettresPhoto', C: LangageDg, at: 0, dur: 2.8},
  {id: 'Demo-TransitionGyrophare', C: LangageDg, at: 2.4, dur: 4},
  {id: 'Demo-TransitionLoupe', C: LangageDg, at: 101.9, dur: 4},
  {id: 'Demo-TransitionPneumatique', C: LangageDg, at: 153.1, dur: 4},
  {id: 'Demo-TransitionStoreVenitien', C: AccueilSecu, at: 150.9, dur: 4},
  {id: 'Demo-BarreRechercheOuvre', C: LangageDg, at: 156.8, dur: 5},
  {id: 'Demo-MetroStations', C: LangageDg, at: 14.4, dur: 4},
  {id: 'Demo-SousTitresPapierMotAMot', C: LangageDg, at: 19.5, dur: 5},
  {id: 'Demo-PorteLumineuse3d', C: PremierEmploi, at: 41.0, dur: 5.5},
  {id: 'Demo-JaugeCompteur100', C: PremierEmploi, at: 51.8, dur: 3.2},
  {id: 'Demo-TexteMorphPreuve', C: PremierEmploi, at: 121.6, dur: 6.2},
  {id: 'Demo-RadarCibles', C: PremierEmploi, at: 188.6, dur: 5},
  {id: 'Demo-ReseauGraphe', C: PremierEmploi, at: 201.6, dur: 10},
  {id: 'Demo-CercleViciseBrise', C: PremierEmploi, at: 221.4, dur: 6},
  {id: 'Demo-CitationOndeChoc', C: CafeHse, at: 16.2, dur: 9.5},
  {id: 'Demo-CarteRetournee3d', C: CafeHse, at: 43.0, dur: 7.5},
  {id: 'Demo-PlanArchitecte', C: CafeHse, at: 82.4, dur: 4},
  {id: 'Demo-QuatreIngredients', C: CafeHse, at: 94.4, dur: 24},
  {id: 'Demo-CoffreTresor', C: CafeHse, at: 199.0, dur: 6},
  {id: 'Demo-PontTraducteur', C: CafeHse, at: 254.2, dur: 4.6},
  {id: 'Demo-FeuilleDeRoute', C: CafeHse, at: 268.4, dur: 22},
  {id: 'Demo-PageDecollee', C: CafeHse, at: 296.4, dur: 6},
  {id: 'Demo-SousTitresNeoBrutal', C: NormesIsac, at: 13.0, dur: 6},
  {id: 'Demo-CarteNormeNeoBrutal', C: NormesIsac, at: 12.9, dur: 12},
  {id: 'Demo-PelliculeFilm', C: NormesIsac, at: 9.4, dur: 3.4},
  {id: 'Demo-TelephoneMessages', C: NormesIsac, at: 5.9, dur: 3.6},
  {id: 'Demo-PanneauIndicateurNon', C: NormesIsac, at: 82.2, dur: 5.6},
  {id: 'Demo-EditeurCodeLive', C: NormesIsac, at: 150.9, dur: 8.4},
  {id: 'Demo-TriangleCid', C: NormesIsac, at: 107.2, dur: 7.6},
  {id: 'Demo-OrganigrammeCamera', C: EquipeIsac, at: 23.4, dur: 13},
  {id: 'Demo-CircuitFerme', C: EquipeIsac, at: 65.6, dur: 10},
  {id: 'Demo-PileReglesQuiTombe', C: EquipeIsac, at: 2.7, dur: 2.6},
  {id: 'Demo-RoueePdca', C: Kaizen, at: 52.6, dur: 7},
  {id: 'Demo-PyramideDomino', C: Kaizen, at: 129.8, dur: 23},
  {id: 'Demo-SixEtapesProgression', C: Kaizen, at: 159.6, dur: 16},
  {id: 'Demo-TourQuiSEffondre', C: Kaizen, at: 228.8, dur: 8},
  {id: 'Demo-GrandChiffreCompteur', C: Kaizen, at: 268.4, dur: 5},
  {id: 'Demo-AfficheArrachee', C: Kaizen, at: 2.8, dur: 7.6},
  {id: 'Demo-CadenasConsignation', C: PlansPrevention, at: 24.2, dur: 4.4},
  {id: 'Demo-BoutonSAbonner', C: PlansPrevention, at: 60.5, dur: 5.8},
  {id: 'Demo-MatricesStrategiques', C: OutilsStrat, at: 28.0, dur: 21},
  {id: 'Demo-NuageGroupes', C: OutilsStrat, at: 68.6, dur: 7},
  {id: 'Demo-MaisonEtapes', C: SmartMethode, at: 29.7, dur: 5},
  {id: 'Demo-TriPriorites', C: Amdec, at: 30.8, dur: 5.6},
  {id: 'Demo-AcronymeDeplie', C: Amdec, at: 2.8, dur: 4.1},
  {id: 'Demo-ForageCouches', C: CinqPourquoiMetro, at: 10.4, dur: 21},
  {id: 'Demo-AreteCamera', C: IshikawaMetro, at: 19.8, dur: 23},
  {id: 'Demo-RoueDemingPente', C: QualiteOutilsMetro, at: 10.0, dur: 13.6},
  {id: 'Demo-TempleTroisPiliers', C: PiliersPrevMetro, at: 55.0, dur: 9.4},
  {id: 'Demo-ChecklistDechiree', C: PiliersPrevMetro, at: 7.0, dur: 4.0},
  {id: 'Demo-FailleOrganisationnelle', C: PiliersTerrainMetro, at: 51.8, dur: 10.2},
  {id: 'Demo-AtelierBalaye', C: SainSaufMetro, at: 21.8, dur: 7.4},
  {id: 'Demo-MaisonRetour', C: SainSaufMetro, at: 55.8, dur: 5.2},
  {id: 'Demo-BesoinOutilFlip', C: BonOutilMetro, at: 64.8, dur: 8},
  {id: 'Demo-EdificeCleDeVoute', C: EdificeIsoMetro, at: 52.0, dur: 18},
  {id: 'Demo-CercleCauserie', C: AnimTerrainMetro, at: 227.3, dur: 19.5},
  {id: 'Demo-EtoileCinqPoints', C: PlanPrevEtapes, at: 26.0, dur: 15.2},
  {id: 'Demo-ExpositionZone', C: DangerRisqueMetro, at: 38.0, dur: 6.0},
  {id: 'Demo-GraveMarbre', C: SecuriteRegleeGeree, at: 66.6, dur: 6.6},
  {id: 'Demo-ScanDangers', C: JsaMetro, at: 9.5, dur: 4.9},
  {id: 'Demo-ArbreScenarios', C: SwiftMetro, at: 30.9, dur: 10.8},
  {id: 'Demo-CourtCircuit', C: ParetoMetro, at: 59.4, dur: 4.1},
  {id: 'Demo-IcebergPlongee', C: TaprootMetro, at: 17.6, dur: 13.6},
  {id: 'Demo-BalanceVivante', C: RhseMetro, at: 19.3, dur: 12.0},
  {id: 'Demo-RoueCycle', C: MissionsMetro, at: 138.6, dur: 9.0},
  {id: 'Demo-EdificeBriques', C: PrincipesMetro, at: 224.6, dur: 11.6},
  {id: 'Demo-MatriceCible', C: EvalRisquesMetro, at: 392.0, dur: 23.0},
  {id: 'Demo-ChecklistAudit', C: Audit13Metro, at: 125.8, dur: 11.0},
  {id: 'Demo-TableauCamera', C: CauseriesMetro, at: 105.5, dur: 15.0},
  {id: 'Demo-RadarParties', C: PartiesMetro, at: 77.2, dur: 13.0},
  {id: 'Demo-BulletinFlash', C: FlashInfoMetro, at: 81.8, dur: 18.0},
  {id: 'Demo-EclairSurtension', C: FoudreMetro, at: 46.7, dur: 20.0},
  {id: 'Demo-ArcadeNiveaux', C: ChallengesMetro, at: 7.4, dur: 14.0},
  {id: 'Demo-TableauPeriodique', C: IsoQuinzeMetro, at: 69.0, dur: 9.5},
  {id: 'Demo-FromageSuisse3D', C: LigneInvisible, at: 33.6, dur: 15.5},
  {id: 'Demo-TableauPeriodique3D', C: IsoQuinze3D, at: 73.4, dur: 7.2},
  {id: 'Demo-SuperpositionSubliminale', C: IsoQuinzeSub, at: 1.8, dur: 10.5},
  {id: 'Demo-CartesAnimees', C: IsoQuinzeCartes, at: 4.6, dur: 7.5},
  {id: 'Demo-CarteGeographique', C: IsoQuinzeCarte, at: 80.3, dur: 6.2},
  {id: 'Demo-MatriceRisques3D', C: Matrice44Metro, at: 11.9, dur: 9.0},
  {id: 'Demo-ScannerHazid', C: HazidMetro, at: 19.5, dur: 5.9},
  {id: 'Demo-DominosMesures', C: AprMetro, at: 19.8, dur: 7.4},
  {id: 'Demo-PidHazop', C: HazopMetro, at: 44.0, dur: 19.0},
  {id: 'Demo-EngrenagesPompe', C: AmdecMetro, at: 19.9, dur: 8.5},
  {id: 'Demo-EntrepotWhatIf', C: WhatIfMetro, at: 27.2, dur: 12.4},
  {id: 'Demo-TapisSwift', C: SwiftTechMetro, at: 17.0, dur: 8.6},
  {id: 'Demo-MachineJsa', C: JsaAstMetro, at: 35.3, dur: 13.4},
  {id: 'Demo-PortesFta', C: FtaMetro, at: 24.8, dur: 13.9},
  {id: 'Demo-ArbreEta', C: EtaMetro, at: 35.6, dur: 11.0},
  {id: 'Demo-TrainSigles', C: SiglesMetro, at: 39.2, dur: 13.0},
  {id: 'Demo-RouleauSigles', C: SiglesQhse, at: 4.6, dur: 9.6},
  {id: 'Demo-RouleauIso', C: IsoQuinzeRouleau, at: 9.6, dur: 9.0},
  {id: 'Demo-ZonesAtex', C: AiprAtexMetro, at: 193.2, dur: 14.0},
  {id: 'Demo-RouleauMethodes', C: MethodesRisquesMetro, at: 171.8, dur: 16.0},
  {id: 'Demo-CalendrierProgramme', C: ProgrammeQhseMetro, at: 74.0, dur: 18.0},
  {id: 'Demo-CarrouselCylindrique', C: Iso45001Metro, at: 52.9, dur: 3.1},
  {id: 'Demo-ComparateurVolet', C: InductionSensibilisationMetro, at: 119.5, dur: 17.0},
  {id: 'Demo-CourbeOubli', C: RefresherHseMetro, at: 139.6, dur: 11.0},
  {id: 'Demo-ScissionLaser', C: Iso9001EvolMetro, at: 34.2, dur: 4.6},
  {id: 'Demo-PermisCadenas', C: SuperviseurHseMetro, at: 19.8, dur: 4.4},
  {id: 'Demo-CylindreVertical', C: SiglesPreventionCylindre, at: 13.0, dur: 7.6},
  {id: 'Demo-PictogrammesSgh', C: PictogrammesSghMetro, at: 0.0, dur: 7.2},
  {id: 'Demo-SeptPrincipesFlux', C: SeptPrincipesMetro, at: 51.9, dur: 5.3},
  {id: 'Demo-OutilsAmelioration', C: OutilsAmeliorationMetro, at: 149.0, dur: 12.0},
  {id: 'Demo-SiglesQhse', C: SiglesQhseMetro, at: 97.4, dur: 9.5},
  {id: 'Demo-SwotMatrice', C: SwotMatriceMetro, at: 129.8, dur: 13.0},
  {id: 'Demo-NormesClimat', C: NormesClimatMetro, at: 48.5, dur: 12.0},
  {id: 'Demo-InducDeduc', C: InducDeducMetro, at: 42.0, dur: 14.0},
  {id: 'Demo-PlanEvacuation', C: PlanEvacuationMetro, at: 113.0, dur: 18.0},
  {id: 'Demo-LoisInvisibles', C: LoisInvisiblesMetro, at: 104.9, dur: 20.0},
  {id: 'Demo-SuperviseurQhse', C: SuperviseurQhseMetro, at: 189.7, dur: 33.0},
  {id: 'Demo-GestionMatrice', C: GestionMatriceMetro, at: 126.0, dur: 24.0},
  {id: 'Demo-VingtEtapesIso', C: VingtEtapesIsoMetro, at: 325.9, dur: 16.0},
  {id: 'Demo-IntegrationQse', C: IntegrationQseMetro, at: 141.5, dur: 16.0},
  {id: 'Demo-Tms', C: TmsMetro, at: 128.0, dur: 16.0},
  {id: 'Demo-PolitiqueSst', C: PolitiqueSstMetro, at: 204.0, dur: 16.0},
  {id: 'Demo-Pestel', C: PestelMetro, at: 58.0, dur: 16.0},
  {id: 'Demo-Benchmarking', C: BenchmarkingMetro, at: 123.0, dur: 16.0},
  {id: 'Demo-AuditInterne', C: AuditInterneMetro, at: 190.0, dur: 16.0},
  {id: 'Demo-PolitiqueSmi', C: PolitiqueSmiMetro, at: 71.5, dur: 16.0},
  {id: 'Demo-Duerp', C: DuerpMetro, at: 191.1, dur: 16.0},
  {id: 'Demo-Iso26000', C: Iso26000Metro, at: 168.3, dur: 16.0},
  {id: 'Demo-AuditCertif', C: AuditCertifMetro, at: 160.2, dur: 16.0},
  {id: 'Demo-Processus', C: ProcessusMetro, at: 213.4, dur: 16.0},
  {id: 'Demo-RapportHebdo', C: RapportHebdoMetro, at: 56.3, dur: 9.0},
  {id: 'Demo-NormesIso', C: NormesIsoMetro, at: 33.1, dur: 10.0},
  {id: 'Demo-Porter', C: PorterMetro, at: 2.7, dur: 9.0},
  {id: 'Demo-Pdca', C: PdcaMetro, at: 2.7, dur: 9.0},
  {id: 'Demo-SevenS', C: SevenSMetro, at: 2.7, dur: 9.0},
  {id: 'Demo-Ansoff', C: AnsoffMetro, at: 2.7, dur: 9.0},
  {id: 'Demo-DangerOuRisque', C: DangerOuRisqueMetro, at: 2.7, dur: 9.0},
  {id: 'Demo-HuitPermis', C: HuitPermisMetro, at: 2.7, dur: 9.0},
  {id: 'Demo-Tortue', C: TortueMetro, at: 2.7, dur: 9.0},
  {id: 'Demo-RseMethodes', C: RseMethodesMetro, at: 2.65, dur: 9.0},
  {id: 'Demo-CharteQualite', C: CharteQualiteMetro, at: 2.65, dur: 9.0},
  {id: 'Demo-CinqS', C: CinqSMetro, at: 2.65, dur: 9.0},
  {id: 'Demo-ProcedureQhse', C: ProcedureQhseMetro, at: 2.65, dur: 9.0},
  {id: 'Demo-PrincipesPrevention', C: PrincipesPreventionMetro, at: 2.0, dur: 9.0},
  {id: 'Demo-IsoMoteur', C: IsoMoteurMetro, at: 2.0, dur: 9.0},
  {id: 'Demo-RisqueBrutNet', C: RisqueBrutNetMetro, at: 104.6, dur: 9.0},
  {id: 'Demo-SwotRecord', C: SwotRecordMetro, at: 2.9, dur: 9.0},
  {id: 'Demo-DangerRecord', C: DangerRecordMetro, at: 19.2, dur: 7.0},
  {id: 'Demo-IshikawaRecord', C: IshikawaRecordMetro, at: 21.0, dur: 9.0},
  {id: 'Demo-TroisBRecord', C: TroisBRecordMetro, at: 28.6, dur: 9.0},
  {id: 'Demo-RespQhseRecord', C: RespQhseRecordMetro, at: 43.0, dur: 9.0},
  {id: 'Demo-MatriceRecord', C: MatriceRecordMetro, at: 41.5, dur: 7.0},
  {id: 'Demo-AnimateurHseRecord', C: AnimateurHseRecord, at: 47.5, dur: 7.0},
  {id: 'Demo-DemarchePreventionHse', C: DemarchePreventionHse, at: 40.0, dur: 7.0},
  {id: 'Demo-ActeursPreventionHse', C: ActeursPreventionHse, at: 336.0, dur: 7.0},
  {id: 'Demo-ManutentionMetro', C: ManutentionMetro, at: 192.6, dur: 9.0},
  {id: 'Demo-PresqueAccidentMetro', C: PresqueAccidentMetro, at: 126.4, dur: 9.0},
  {id: 'Demo-ResponsabilitePenaleMetro', C: ResponsabilitePenaleMetro, at: 102.6, dur: 9.0},
  {id: 'Demo-ReglesOrPapier', C: ReglesOrPapier, at: 150.6, dur: 7.0},
  {id: 'Demo-PomodoroMetro', C: PomodoroMetro, at: 123.2, dur: 7.0},
  {id: 'Demo-PriseDePosteMetro', C: PriseDePosteMetro, at: 22.6, dur: 7.0},
  {id: 'Demo-DixOutilsQhseMetro', C: DixOutilsQhseMetro, at: 125.4, dur: 7.0},
  {id: 'Demo-CoordonnateurHseMetro', C: CoordonnateurHseMetro, at: 215.5, dur: 7.0},
  {id: 'Demo-CriteresSmiMetro', C: CriteresSmiMetro, at: 115.5, dur: 7.0},
  {id: 'Demo-AmdecCinqEtapesMetro', C: AmdecCinqEtapesMetro, at: 136.8, dur: 7.0},
  {id: 'Demo-EisenhowerMetro', C: EisenhowerMetro, at: 283.0, dur: 7.0},
  {id: 'Demo-NeufRaisonsRseMetro', C: NeufRaisonsRseMetro, at: 130.5, dur: 7.0},
  {id: 'Demo-IdentificationEvaluationUiRubalise', C: IdentUiRubalise, at: 25.9, dur: 7.0},
  {id: 'Demo-QuelOutilQhseMetro', C: QuelOutilQhseMetro, at: 142.6, dur: 7.0},
  {id: 'Demo-QuatorzeOutilsStratMetro', C: QuatorzeOutilsStratMetro, at: 106.4, dur: 7.0},
  {id: 'Demo-TableauBordEpi', C: TdbEpi, at: 36.0, dur: 7.0},
  {id: 'Demo-LivreIso14001', C: LivreIso14001, at: 57.0, dur: 7.0},
  {id: 'Demo-EvalRisquesInterviewMetro', C: EvalRisquesInterviewMetro, at: 60.8, dur: 7.0},
  {id: 'Demo-FondationProjetQhseMetro', C: FondationProjetQhseMetro, at: 241.0, dur: 7.0},
  {id: 'Demo-MatriceConformiteMetro', C: MatriceConformiteMetro, at: 6.8, dur: 7.0},
  {id: 'Demo-VeritesImmuablesQhseMetro', C: VeritesImmuablesQhseMetro, at: 58.0, dur: 9.0},
  {id: 'Demo-ExerciceEvacuationMetro', C: ExerciceEvacuationMetro, at: 222.0, dur: 9.0},
  {id: 'Demo-AnalyseRisquesTerrainMetro', C: AnalyseRisquesTerrainMetro, at: 216.6, dur: 9.0},
  {id: 'Demo-IndicateursQhseMetro', C: IndicateursQhseMetro, at: 230.0, dur: 9.0},
  {id: 'Demo-SstDangersRisquesMetro', C: SstDangersRisquesMetro, at: 33.6, dur: 9.0},
  {id: 'Demo-MatriceRisquesQhseMetro', C: MatriceRisquesQhseMetro, at: 184.0, dur: 9.0},
  {id: 'Demo-MaitriserQseSmiMetro', C: MaitriserQseSmiMetro, at: 186.0, dur: 9.0},
  {id: 'Demo-QhseInvestissementMetro', C: QhseInvestissementMetro, at: 4.0, dur: 9.0},
  {id: 'Demo-ImpactsAccidentTravailMetro', C: ImpactsAccidentTravailMetro, at: 5.0, dur: 9.0},
  {id: 'Demo-Iso45001ProactiveMetro', C: Iso45001ProactiveMetro, at: 18.0, dur: 9.0},
  {id: 'Demo-SstIdealTerrainMetro', C: SstIdealTerrainMetro, at: 86.0, dur: 9.0},
  {id: 'Demo-QhseDangerStrategieMetro', C: QhseDangerStrategieMetro, at: 125.0, dur: 9.0},
  {id: 'Demo-PanneauxLangageMetro', C: PanneauxLangageMetro, at: 136.0, dur: 9.0},
  {id: 'Demo-DuerpEssentielMetro', C: DuerpEssentielMetro, at: 9.3, dur: 9.0},
  {id: 'Demo-PermisDepotageMetro', C: PermisDepotageMetro, at: 105.3, dur: 9.0},
  {id: 'Demo-AccidentTravailMetro', C: AccidentTravailMetro, at: 241.0, dur: 9.0},
  {id: 'Demo-PiliersSecuriteMetro', C: PiliersSecuriteMetro, at: 241.0, dur: 9.0},
  {id: 'Demo-EdificeQhseMetro', C: EdificeQhseMetro, at: 59.2, dur: 9.0},
  {id: 'Demo-EfficaciteSmqMetro', C: EfficaciteSmqMetro, at: 121.0, dur: 9.0},
  {id: 'Demo-DemarcheQualiteMetro', C: DemarcheQualiteMetro, at: 67.5, dur: 9.0},
  {id: 'Demo-Iso14001PrincipesMetro', C: Iso14001PrincipesMetro, at: 62.2, dur: 9.0},
  {id: 'Demo-ConformiteIcpeMetro', C: ConformiteIcpeMetro, at: 116.6, dur: 9.0},
  {id: 'Demo-CertificationIso9001Metro', C: CertificationIso9001Metro, at: 155.8, dur: 10.0},
  {id: 'Demo-TroisTypesProcessusMetro', C: TroisTypesProcessusMetro, at: 89.8, dur: 10.0},
  {id: 'Demo-DefinitionDangerMetro', C: DefinitionDangerMetro, at: 11.8, dur: 8.0},
  {id: 'Demo-DefinitionRisqueMetro', C: DefinitionRisqueMetro, at: 2.0, dur: 8.0},
  {id: 'Demo-ErreursDangerRisqueMetro', C: ErreursDangerRisqueMetro, at: 25.0, dur: 9.0},
  {id: 'Demo-EvaluerRisquesEtapesMetro', C: EvaluerRisquesEtapesMetro, at: 32.2, dur: 8.0},
  {id: 'Demo-AnalyseRisquesQhseMetro', C: AnalyseRisquesQhseMetro, at: 50.2, dur: 10.0},
  {id: 'Demo-DangerVsRisqueMetro', C: DangerVsRisqueMetro, at: 69.0, dur: 13.5},
  {id: 'Demo-QhseDefinitionMetro', C: QhseDefinitionMetro, at: 139.2, dur: 12.0},
  {id: 'Demo-ProcedureVsInstructionMetro', C: ProcedureVsInstructionMetro, at: 130.5, dur: 14.0},
  {id: 'Demo-EvaluationRisquesCotationMetro', C: EvaluationRisquesCotationMetro, at: 192.8, dur: 19.0},
  {id: 'Demo-AccidentTravailGraviteMetro', C: AccidentTravailGraviteMetro, at: 213.24, dur: 22.0},
  {id: 'Demo-DocumentsManagerQhseMetro', C: DocumentsManagerQhseMetro, at: 88.0, dur: 22.0},
  {id: 'Demo-DuerpPdpPpspsMetro', C: DuerpPdpPpspsMetro, at: 205.8, dur: 16.0},
  {id: 'Demo-IdentifierDangersMetro', C: IdentifierDangersMetro, at: 237.0, dur: 25.0},
  {id: 'Demo-PromoParcoursIphone', C: PromoParcoursIphoneDemo, at: 9.7, dur: 8.0},
  {id: 'Demo-AuditChantierMetro', C: AuditChantierMetro, at: 186.8, dur: 48.0},
  {id: 'Demo-DeployerQhseCinema2D', C: DeployerQhseMetro, at: 120.6, dur: 35.0},
  {id: 'Demo-ProQhseZeroPremium', C: ProQhseZeroMetro, at: 381.4, dur: 30.0},
  {id: 'Demo-AnalyseRisquesCinematique', C: AnalyseRisquesMetro, at: 50.2, dur: 22.0},
  {id: 'Demo-DuerpPremiumCoactivite', C: DuerpPremiumMetro, at: 140.2, dur: 17.0},
  {id: 'Demo-PdcaIso9001Dynamique', C: PdcaIso9001Metro, at: 176.5, dur: 12.0},
  {id: 'Demo-IndicateursQualite', C: IndicateursIso9001Metro, at: 174.8, dur: 14.0},
  {id: 'Demo-DuerpAZ', C: DuerpAzMetro, at: 73.0, dur: 13.0},
  {id: 'Demo-InspectionTerrain', C: InspectionSecuriteMetro, at: 38.6, dur: 14.0},
  {id: 'Demo-InductionBarriere', C: InductionHseMetro, at: 17.5, dur: 12.0},
  {id: 'Demo-BoiteOutilsQhse', C: OutilQhseChoixMetro, at: 43.5, dur: 12.0},
  {id: 'Demo-CultureSecuriteSignes', C: SignesCultureFaibleMetro, at: 36.3, dur: 11.0},
  {id: 'Demo-ProbabiliteSemiRealiste', C: ProbabiliteRisqueMetro, at: 127.0, dur: 12.0},
  {id: 'Demo-GraviteFormuleMatrice', C: GraviteRisqueMetro, at: 205.5, dur: 14.0},
  {id: 'Demo-JourneeQhseCamera', C: QuotidienQhseMetro, at: 128.9, dur: 10.0},
  {id: 'Demo-MoteurHuitCylindres', C: HuitEtapesQhseMetro, at: 44.5, dur: 10.0},
  {id: 'Demo-PhotoCinemaOutils', C: OutilsEssentielsQhseMetro, at: 29.4, dur: 10.0},
  {id: 'Demo-CotationCriticitePhoto', C: EvaluerUnRisqueQhseMetro, at: 149.4, dur: 10.0},
  {id: 'Demo-FriseNormesPhoto', C: NormeIso9001EssentielMetro, at: 121.9, dur: 10.0},
  {id: 'Demo-QuatreCartesFonctions', C: QuatreFonctionsQhseMetro, at: 0.1, dur: 9.0},
  {id: 'Demo-TableauComparatifPhoto', C: InspectionAuditEnvMetro, at: 254.0, dur: 10.0},
  {id: 'Demo-CompteurSeuilsPhoto', C: PlanPreventionApresMetro, at: 107.8, dur: 9.0},
  {id: 'Demo-PortailLosangePictogramme', C: NeufPictogrammesSghMetro, at: 59.6, dur: 9.0},
  {id: 'Demo-CouteauSuisseRolesSvg', C: ManagerQhseRolesMetro, at: 9.6, dur: 15.0},
  {id: 'Demo-CycleQuatreObjetsSvg', C: PreventeurSanteSecuriteMetro, at: 41.0, dur: 18.0},
  {id: 'Demo-MultiStylesBlueprintIso', C: PreventeurSanteSecuriteMetro, at: 0.3, dur: 18.0},
  {id: 'Demo-RubaliseVisagesSvg', C: QuatreVisagesRisquesMetro, at: 49.5, dur: 18.0},
  {id: 'Demo-AuditChantierEtapesSvg', C: RealiserAuditChantierMetro, at: 284.5, dur: 18.0},
  {id: 'Demo-PlanDeCoursVoixOrigine', C: PlanPreventionApresMetro, at: 0.0, dur: 18.0},
  {id: 'Demo-RadarDeriveSignalement', C: PresqueAccidentsIgnoresMetro, at: 164.8, dur: 18.0},
  {id: 'Demo-FicheDocumentClasseur', C: QuinzeDocumentsQhseMetro, at: 205.4, dur: 18.0},
  {id: 'Demo-PlanDeCoursQuestionsScript', C: PrisePosteQhseMetro, at: 0.0, dur: 33.0},
  {id: 'Demo-TableauPrevuRealite', C: DeJureDeFactoMetro, at: 180.0, dur: 18.0},
  {id: 'Demo-PyramideObligationsSeveso', C: SitesSevesoClassementMetro, at: 281.5, dur: 19.0},
  {id: 'Demo-BalanceDilemmeProduction', C: ReglesContourneesMetro, at: 213.4, dur: 25.0},
  {id: 'Demo-VueEclateeExtincteur', C: ExtincteurEclate, at: 0.0, dur: 12.0},
  {id: 'Demo-RouesDemingCoins', C: EpiProtectionMetro, at: 29.0, dur: 12.0},
  {id: 'Demo-TransitionChapitrePremium', C: ReglesContourneesEpureMetro, at: 66.5, dur: 6.0},
  {id: 'Demo-ArretesPoissonIshikawa', C: IshikawaEpureMetro, at: 14.2, dur: 14.0},
  {id: 'Demo-TransitionIrisDeming', C: MethodesRisquesEpureMetro, at: 72.4, dur: 3.2},
  {id: 'Demo-ParcoursMoisPyramideDocs', C: QhseCompetentEpureMetro, at: 412.4, dur: 14.0},
  {id: 'Demo-IllustrationsPareto', C: ParetoEpureMetro, at: 32.6, dur: 26.0},
  {id: 'Demo-KitMotionDynamique', C: ToolboxDynamiqueMetro, at: 82.0, dur: 40.0},
  {id: 'Demo-NormesIsoEpure', C: NormesIsoEpure, at: 17.0, dur: 24.0},
  {id: 'Demo-ModeleEpure', C: GuideIsoEpure, at: 47.5, dur: 10.0},
  {id: 'Demo-SiglesQhseEpure', C: SiglesQhseEpure, at: 148.0, dur: 14.0},
  {id: 'Demo-FonctionsQhseEpure', C: FonctionsQhseEpure, at: 274.0, dur: 18.0},
  {id: 'Demo-Pareto8020Epure', C: Pareto8020Epure, at: 39.0, dur: 14.0},
  {id: 'Demo-SmiCompletEpure', C: SmiCompletEpure, at: 390.0, dur: 16.0},
  {id: 'Demo-AuditInspectionEnvEpure', C: AuditInspectionEnvEpure, at: 248.0, dur: 16.0},
  {id: 'Demo-ConformiteJureFactoEpure', C: ConformiteJureFactoEpure, at: 132.0, dur: 16.0},
  {id: 'Demo-CoutNonQualiteEpure', C: CoutNonQualiteEpure, at: 54.0, dur: 16.0},
  {id: 'Demo-AnalyseAccidentEpure', C: AnalyseAccidentEpure, at: 106.5, dur: 16.0},
  {id: 'Demo-AmdecNeufEtapesEpure', C: AmdecNeufEtapesEpure, at: 48.0, dur: 16.0},
  {id: 'Demo-MissionsServiceQhseEpure', C: MissionsServiceQhseEpure, at: 8.5, dur: 16.0},
  {id: 'Demo-DangerRisqueDommageEpure', C: DangerRisqueDommageEpure, at: 94.5, dur: 16.0},
  {id: 'Demo-TestPompe3D', C: TestPompe3D, at: 0, dur: 15.0},
  {id: 'Demo-AccidentIncidentPresqueEpure', C: AccidentIncidentPresqueEpure, at: 86.5, dur: 16.0},
  {id: 'Demo-IdentifierDangersEpure', C: IdentifierDangersEpure, at: 54.5, dur: 24.0},
  {id: 'Demo-PreventionRisquesProEpure', C: PreventionRisquesProEpure, at: 72.5, dur: 22.0},
  {id: 'Demo-DangerRisqueMaterialise', C: DangerRisqueMaterialise, at: 105.5, dur: 22.0},
  {id: 'Demo-HaccpMaitriseSanitaire', C: HaccpMaitriseSanitaire, at: 22.0, dur: 16.0},
  {id: 'Demo-SncTikTok', C: SncTikTok, at: 19.0, dur: 12.0},
  {id: 'Demo-IshikawaChantier', C: IshikawaChantier, at: 66.0, dur: 16.0},
  {id: 'Demo-HierarchieMesuresPrevention', C: HierarchieMesuresPrevention, at: 24.0, dur: 20.0},
  {id: 'Demo-EauJavelMelanges', C: EauJavelMelanges, at: 19.0, dur: 20.0},
  {id: 'Demo-ValeurSecuriteTravailleur', C: ValeurSecuriteTravailleur, at: 30.0, dur: 20.0},
  {id: 'Demo-Voeux2027', C: Voeux2027, at: 4.0, dur: 12.0},
  {id: 'Demo-MetiersHse', C: MetiersHse, at: 0.0, dur: 20.0},
  {id: 'Demo-CinqPourquoiPremium', C: CinqPourquoiPremium, at: 0.0, dur: 20.0},
  {id: 'Demo-PermisFeuVisite', C: PermisFeuVisite, at: 17.0, dur: 16.0},
];

export const LibraryDemos: React.FC = () => (
  <>
    {DEMOS.map(({id, C, at, dur}) => (
      <Composition key={id} id={id} component={() => <Window start={s(at)}><C /></Window>} durationInFrames={s(dur)} fps={FPS} width={1080} height={1920} />
    ))}
  </>
);
