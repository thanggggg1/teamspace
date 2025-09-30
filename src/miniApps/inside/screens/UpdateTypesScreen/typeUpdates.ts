import {
  IC_FILLED_BAR_CHART,
  IC_FILLED_FEEDS,
  IC_FILLED_STAR,
  IC_FILLED_TEMPLATE,
  IC_FILLED_WELCOME,
  Icons
} from "@true/asset";
import { navigateToAnnouncementScreen, navigateToEventScreen, navigateToFilteredTypeScreen } from "@inside/utils";
import { ETypeUpdate } from "@inside/store/updates/type";

export const typeUpdates: { [id: string]: { title: string, icon: any, subTitle: string, onPress: () => void } } = {
  events: {
    title: "Events",
    subTitle: "Events taking place in the company or events related to the company",
    icon: Icons.Filled.CALENDAR,
    onPress: navigateToEventScreen
  },
  announcement: {
    title: "Announcements",
    subTitle: "Important announcements, related to policies, regimes, documents",
    icon: Icons.Filled.SPEAKER_WAVE,
    onPress: navigateToAnnouncementScreen
  },
  update: {
    title: "Quick & styled updates",
    subTitle: "Quick updates, simple informations and short announcements",
    icon: IC_FILLED_FEEDS,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.UPDATE
      });
    }
  },
  idea: {
    title: "Ideas",
    subTitle: "Ideas are raised want people to discuss. Content is often informal or unofficial",
    icon: Icons.Filled.LIGHT_BULB,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.IDEA
      });
    }
  },
  topics: {
    title: "Topics",
    subTitle: "The poster raised the certain topic in the company, gave the opinion and discuss",
    icon: Icons.Filled.DOCUMENT_TEXT,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.TOPIC
      });
    }
  },
  polls: {
    title: "Polls",
    subTitle: "Survey for all employees in the company",
    icon: IC_FILLED_BAR_CHART,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.POLL
      });
    }
  },
  welcome: {
    title: "Welcomes",
    subTitle: "Welcome new employees",
    icon: IC_FILLED_WELCOME,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.WELCOME
      });
    }
  },
  companyletters: {
    title: "Board letters",
    subTitle: "Important announcements from the boards",
    icon: IC_FILLED_STAR,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.COMPANY_LETTER
      });
    }
  },
  companycorevalues: {
    title: "Core value",
    subTitle: "Core values of the company",
    icon: Icons.Filled.SPARKLES,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.CORE_VALUE
      });
    }
  },
  external: {
    title: "Others",
    subTitle: "Custom templates",
    icon: IC_FILLED_TEMPLATE,
    onPress: () => {
      navigateToFilteredTypeScreen({
        type: ETypeUpdate.EXTERNAL
      });
    }
  }
};
