import type {NavigatorScreenParams} from '@react-navigation/native';
import type {EMIInput, LoanTypeId} from '../types';

/** Bottom-tab routes. */
export type TabParamList = {
  Home: undefined;
  Tools: undefined;
  History: undefined;
  Settings: undefined;
};

/** Root stack routes. */
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Main: NavigatorScreenParams<TabParamList> | undefined;
  Result: {input: EMIInput; loanType: LoanTypeId | null};
  PrivacyPolicy: undefined;
  About: undefined;
  Prepayment: {input?: EMIInput} | undefined;
  Eligibility: undefined;
  ProcessingFee: {principal?: number} | undefined;
  Comparison: undefined;
};

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
