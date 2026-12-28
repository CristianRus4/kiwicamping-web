import type { Article } from "@/lib/article-model";
import { article as janToMarch, faq as faqJanToMarch } from "@/lib/content/gaps-new-zealand-in-january-february-march-camping";
import { article as hotPools, faq as faqHotPools } from "@/lib/content/gaps-hot-pools-hot-springs-camping-new-zealand";
import { article as tauranga, faq as faqTauranga } from "@/lib/content/gaps-camping-tauranga-mount-maunganui-papamoa";
import { article as wanaka, faq as faqWanaka } from "@/lib/content/gaps-camping-in-wanaka";
import { article as rotorua, faq as faqRotorua } from "@/lib/content/gaps-camping-in-rotorua";
import { article as raglan, faq as faqRaglan } from "@/lib/content/gaps-camping-in-raglan";
import { article as gisborne, faq as faqGisborne } from "@/lib/content/gaps-camping-in-gisborne";
import { article as tekapoQueenstown, faq as faqTekapoQueenstown } from "@/lib/content/gaps-tekapo-to-queenstown-drive-guide";
import { article as beaches, faq as faqBeaches } from "@/lib/content/gaps-best-beach-campsites-new-zealand";
import { article as napier, faq as faqNapier } from "@/lib/content/gaps-camping-napier-hawkes-bay";
import { article as nelson, faq as faqNelson } from "@/lib/content/gaps-camping-in-nelson";
import { article as whangarei, faq as faqWhangarei } from "@/lib/content/gaps-camping-in-whangarei";
import { article as twizel, faq as faqTwizel } from "@/lib/content/gaps-camping-in-twizel";
import { article as teAnau, faq as faqTeAnau } from "@/lib/content/gaps-camping-in-te-anau";
import { article as dunedin, faq as faqDunedin } from "@/lib/content/gaps-camping-in-dunedin";
import { article as rotoruaTaupo, faq as faqRotoruaTaupo } from "@/lib/content/gaps-rotorua-to-taupo-drive-guide";
import { article as teAnauMilford, faq as faqTeAnauMilford } from "@/lib/content/gaps-te-anau-to-milford-sound-drive-guide";
import carHire, { faq as faqCarHire } from "@/lib/content/gaps-car-hire-new-zealand";
import esim, { faq as faqEsim } from "@/lib/content/gaps-esim-sim-card-phone-coverage-new-zealand-camping";
import cabins, { faq as faqCabins } from "@/lib/content/gaps-holiday-park-cabins-new-zealand";
import railTrail, { faq as faqRailTrail } from "@/lib/content/gaps-otago-central-rail-trail-camping";
import { article as invercargill, faq as faqInvercargill } from "@/lib/content/gaps-queenstown-to-invercargill-drive-guide";
import { article as lotr, faq as faqLotr } from "@/lib/content/gaps-lord-of-the-rings-locations-campervan-route";
import oneTrip, { faq as faqOneTrip } from "@/lib/content/gaps-new-zealand-and-australia-one-trip";
import carFree, { faq as faqCarFree } from "@/lib/content/gaps-travel-new-zealand-without-a-car";
import queenCharlotte, { faq as faqQueenCharlotte } from "@/lib/content/gaps-queen-charlotte-track-camping";
import fishing, { faq as faqFishing } from "@/lib/content/gaps-fishing-licence-camping-new-zealand";
import { article as tekapoWanaka, faq as faqTekapoWanaka } from "@/lib/content/gaps-tekapo-to-wanaka-drive-guide";
import { article as rotoruaWellington, faq as faqRotoruaWellington } from "@/lib/content/gaps-rotorua-to-wellington-drive-guide";
import { article as queenstownTeAnau, faq as faqQueenstownTeAnau } from "@/lib/content/gaps-queenstown-to-te-anau-drive-guide";
import farmStays, { faq as faqFarmStays } from "@/lib/content/gaps-farm-stays-new-zealand";
import rooftopTents, { faq as faqRooftopTents } from "@/lib/content/gaps-rooftop-tents-new-zealand";
import { article as aucklandHamilton, faq as faqAucklandHamilton } from "@/lib/content/gaps-auckland-to-hamilton-drive-guide";
import { article as octoberNovember, faq as faqOctoberNovember } from "@/lib/content/gaps-new-zealand-in-october-november-camping";
import doYouNeedTravelInsuranceNewZealand, { faq as faqDoYouNeedTravelInsuranceNewZealand } from "@/lib/content/gaps-do-you-need-travel-insurance-new-zealand";
import accCoverVisitorsNewZealand, { faq as faqAccCoverVisitorsNewZealand } from "@/lib/content/gaps-acc-cover-visitors-new-zealand";
import hospitalDoctorCostsVisitorsNewZealand, { faq as faqHospitalDoctorCostsVisitorsNewZealand } from "@/lib/content/gaps-hospital-doctor-costs-visitors-new-zealand";
import ambulanceHelicopterRescueCostNewZealand, { faq as faqAmbulanceHelicopterRescueCostNewZealand } from "@/lib/content/gaps-ambulance-helicopter-rescue-cost-new-zealand";
import campervanHireInsuranceExcessNewZealand, { faq as faqCampervanHireInsuranceExcessNewZealand } from "@/lib/content/gaps-campervan-hire-insurance-excess-new-zealand";
import doAustraliansNeedTravelInsuranceNewZealand, { faq as faqDoAustraliansNeedTravelInsuranceNewZealand } from "@/lib/content/gaps-do-australians-need-travel-insurance-new-zealand";
import carAccidentNewZealandVisitors, { faq as faqCarAccidentNewZealandVisitors } from "@/lib/content/gaps-car-accident-new-zealand-visitors";
import healthInsuranceWorkingHolidayVisaNewZealand, { faq as faqHealthInsuranceWorkingHolidayVisaNewZealand } from "@/lib/content/gaps-health-insurance-working-holiday-visa-new-zealand";
import caravanMotorhomeInsuranceNewZealand, { faq as faqCaravanMotorhomeInsuranceNewZealand } from "@/lib/content/gaps-caravan-motorhome-insurance-new-zealand";
import campervanBreakdownRoadsideAssistanceNewZealand, { faq as faqCampervanBreakdownRoadsideAssistanceNewZealand } from "@/lib/content/gaps-campervan-breakdown-roadside-assistance-new-zealand";
import bringingMedicinesNewZealandPharmacy, { faq as faqBringingMedicinesNewZealandPharmacy } from "@/lib/content/gaps-bringing-medicines-new-zealand-pharmacy";
import lostStolenPassportTheftCampingNewZealand, { faq as faqLostStolenPassportTheftCampingNewZealand } from "@/lib/content/gaps-lost-stolen-passport-theft-camping-new-zealand";
import emergencyNumbersNewZealand, { faq as faqEmergencyNumbersNewZealand } from "@/lib/content/gaps-emergency-numbers-new-zealand";
import campingOrewaHibiscusCoast, { faq as faqCampingOrewaHibiscusCoast } from "@/lib/content/gaps-camping-orewa-hibiscus-coast";
import campingInWaihiBeach, { faq as faqCampingInWaihiBeach } from "@/lib/content/gaps-camping-in-waihi-beach";
import campingWaipuMangawhai, { faq as faqCampingWaipuMangawhai } from "@/lib/content/gaps-camping-waipu-mangawhai";
import campingOhopeWhakatane, { faq as faqCampingOhopeWhakatane } from "@/lib/content/gaps-camping-ohope-whakatane";
import campingInNewPlymouth, { faq as faqCampingInNewPlymouth } from "@/lib/content/gaps-camping-in-new-plymouth";
import campingPictonBlenheim, { faq as faqCampingPictonBlenheim } from "@/lib/content/gaps-camping-picton-blenheim";
import campingHokitikaGreymouth, { faq as faqCampingHokitikaGreymouth } from "@/lib/content/gaps-camping-hokitika-greymouth";
import campingOamaruTimaruMoeraki, { faq as faqCampingOamaruTimaruMoeraki } from "@/lib/content/gaps-camping-oamaru-timaru-moeraki";
import campingCromwellAlexandraClyde, { faq as faqCampingCromwellAlexandraClyde } from "@/lib/content/gaps-camping-cromwell-alexandra-clyde";
import campingInHanmerSprings, { faq as faqCampingInHanmerSprings } from "@/lib/content/gaps-camping-in-hanmer-springs";
import campingInvercargillBluff, { faq as faqCampingInvercargillBluff } from "@/lib/content/gaps-camping-invercargill-bluff";
import campingPalmerstonNorthManawatu, { faq as faqCampingPalmerstonNorthManawatu } from "@/lib/content/gaps-camping-palmerston-north-manawatu";

const withFaq = (item: Article, faq: Article["faq"]): Article => ({ ...item, faq: item.faq ?? faq });

/**
 * Guides added from the gaps research of 22 December 2026, then insurance, accidents and medical costs
 * (26 December) and the town guides (28 December). Each guide's `publishAt` is its opening day; the list
 * of days is in docs/growth/publish-schedule.md.
 */
export const gapsArticles: Article[] = [
  withFaq(janToMarch, faqJanToMarch),
  withFaq(hotPools, faqHotPools),
  withFaq(tauranga, faqTauranga),
  withFaq(wanaka, faqWanaka),
  withFaq(rotorua, faqRotorua),
  withFaq(raglan, faqRaglan),
  withFaq(beaches, faqBeaches),
  withFaq(napier, faqNapier),
  withFaq(gisborne, faqGisborne),
  withFaq(nelson, faqNelson),
  withFaq(tekapoQueenstown, faqTekapoQueenstown),
  withFaq(whangarei, faqWhangarei),
  withFaq(twizel, faqTwizel),
  withFaq(teAnau, faqTeAnau),
  withFaq(dunedin, faqDunedin),
  withFaq(rotoruaTaupo, faqRotoruaTaupo),
  withFaq(teAnauMilford, faqTeAnauMilford),
  withFaq(queenstownTeAnau, faqQueenstownTeAnau),
  withFaq(tekapoWanaka, faqTekapoWanaka),
  withFaq(rotoruaWellington, faqRotoruaWellington),
  withFaq(queenCharlotte, faqQueenCharlotte),
  withFaq(fishing, faqFishing),
  withFaq(carHire, faqCarHire),
  withFaq(esim, faqEsim),
  withFaq(cabins, faqCabins),
  withFaq(railTrail, faqRailTrail),
  withFaq(invercargill, faqInvercargill),
  withFaq(lotr, faqLotr),
  withFaq(oneTrip, faqOneTrip),
  withFaq(carFree, faqCarFree),
  withFaq(farmStays, faqFarmStays),
  withFaq(rooftopTents, faqRooftopTents),
  withFaq(aucklandHamilton, faqAucklandHamilton),
  withFaq(octoberNovember, faqOctoberNovember),
  withFaq(doYouNeedTravelInsuranceNewZealand, faqDoYouNeedTravelInsuranceNewZealand),
  withFaq(accCoverVisitorsNewZealand, faqAccCoverVisitorsNewZealand),
  withFaq(hospitalDoctorCostsVisitorsNewZealand, faqHospitalDoctorCostsVisitorsNewZealand),
  withFaq(ambulanceHelicopterRescueCostNewZealand, faqAmbulanceHelicopterRescueCostNewZealand),
  withFaq(campervanHireInsuranceExcessNewZealand, faqCampervanHireInsuranceExcessNewZealand),
  withFaq(doAustraliansNeedTravelInsuranceNewZealand, faqDoAustraliansNeedTravelInsuranceNewZealand),
  withFaq(carAccidentNewZealandVisitors, faqCarAccidentNewZealandVisitors),
  withFaq(healthInsuranceWorkingHolidayVisaNewZealand, faqHealthInsuranceWorkingHolidayVisaNewZealand),
  withFaq(caravanMotorhomeInsuranceNewZealand, faqCaravanMotorhomeInsuranceNewZealand),
  withFaq(campervanBreakdownRoadsideAssistanceNewZealand, faqCampervanBreakdownRoadsideAssistanceNewZealand),
  withFaq(bringingMedicinesNewZealandPharmacy, faqBringingMedicinesNewZealandPharmacy),
  withFaq(lostStolenPassportTheftCampingNewZealand, faqLostStolenPassportTheftCampingNewZealand),
  withFaq(emergencyNumbersNewZealand, faqEmergencyNumbersNewZealand),
  withFaq(campingOrewaHibiscusCoast, faqCampingOrewaHibiscusCoast),
  withFaq(campingInWaihiBeach, faqCampingInWaihiBeach),
  withFaq(campingWaipuMangawhai, faqCampingWaipuMangawhai),
  withFaq(campingOhopeWhakatane, faqCampingOhopeWhakatane),
  withFaq(campingInNewPlymouth, faqCampingInNewPlymouth),
  withFaq(campingPictonBlenheim, faqCampingPictonBlenheim),
  withFaq(campingHokitikaGreymouth, faqCampingHokitikaGreymouth),
  withFaq(campingOamaruTimaruMoeraki, faqCampingOamaruTimaruMoeraki),
  withFaq(campingCromwellAlexandraClyde, faqCampingCromwellAlexandraClyde),
  withFaq(campingInHanmerSprings, faqCampingInHanmerSprings),
  withFaq(campingInvercargillBluff, faqCampingInvercargillBluff),
  withFaq(campingPalmerstonNorthManawatu, faqCampingPalmerstonNorthManawatu),
];
