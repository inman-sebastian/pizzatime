export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  Date: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  DayOfWeek: { input: any; output: any; }
  EmailAddress: { input: any; output: any; }
  ExternalID: { input: any; output: any; }
  JSON: { input: any; output: any; }
  JSONObject: { input: any; output: any; }
  NonEmptyString: { input: any; output: any; }
  NonNegativeFloat: { input: any; output: any; }
  NonNegativeInt: { input: any; output: any; }
  PhoneNumber: { input: any; output: any; }
  PositiveFloat: { input: any; output: any; }
  PositiveInt: { input: any; output: any; }
  PostalCode: { input: any; output: any; }
  TimeWithoutZone: { input: any; output: any; }
  Timezone: { input: any; output: any; }
  TwoDigitMonth: { input: any; output: any; }
  TwoDigitYear: { input: any; output: any; }
  URL: { input: any; output: any; }
  UUID: { input: any; output: any; }
};

/** Represents successful creation of a favorite item */
export type AddCustomerFavoriteItemSuccess = {
  __typename?: 'AddCustomerFavoriteItemSuccess';
  /** The added favorite item */
  favoriteItem: FavoriteItem;
};

/** Represents successful creation of a favorite order */
export type AddCustomerFavoriteOrderSuccess = {
  __typename?: 'AddCustomerFavoriteOrderSuccess';
  /** The added favorite order */
  favoriteOrder: FavoriteOrder;
};

/** Represents successful result of addCustomerFavoriteStore processing */
export type AddCustomerFavoriteStoreSuccess = {
  __typename?: 'AddCustomerFavoriteStoreSuccess';
  /** The added favorite store */
  favoriteStore: FavoriteStore;
};

/** An error indicating there was an issue adding an extra tip. */
export type AddExtraOrderTipError = Error & {
  __typename?: 'AddExtraOrderTipError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** Input for addExtraOrderTip. */
export type AddExtraOrderTipInput = {
  /** The tip amount to be appended to the order. */
  amount: MoneyInput;
  /** The order id of the associated order that will be updated. */
  orderId: Scalars['UUID']['input'];
};

/** An error indicating the extra tip was not allowed. */
export type AddExtraOrderTipNotAllowedError = Error & {
  __typename?: 'AddExtraOrderTipNotAllowedError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** Whether or not the request was successful. */
export type AddExtraOrderTipResponse = AddExtraOrderTipError | AddExtraOrderTipNotAllowedError | AddExtraOrderTipSuccess | OrderNotFoundError;

/** The successful response from adding an extra tip. */
export type AddExtraOrderTipSuccess = {
  __typename?: 'AddExtraOrderTipSuccess';
  /** The associated order. */
  order: FullOrRedactedOrder;
};

/** Input for addFavoriteItem */
export type AddFavoriteItemInput = {
  /** Details about the favorite bundle. Either a configured product or bundle must be specified */
  configuredBundle?: InputMaybe<FavoriteConfiguredBundleInput>;
  /** Details about the favorite product. Either a configured product or bundle must be specified */
  configuredProduct?: InputMaybe<FavoriteConfiguredProductInput>;
  /** Alternate text for the image representing the favorite item */
  imageAltText?: InputMaybe<Scalars['String']['input']>;
  /** URL to an image representing the favorite item */
  imageUrl?: InputMaybe<Scalars['URL']['input']>;
  /** Name of the favorite item */
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** Special instructions associated with the product */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** Result of addFavoriteItem mutation */
export type AddFavoriteItemResponse = AddCustomerFavoriteItemSuccess | CustomerNotFoundError | FavoriteItemInvalidInputError | FavoriteItemLimitReachedError;

/** Input for addFavoriteOrder */
export type AddFavoriteOrderInput = {
  /** The list of bundle line items in the favorite order. At least one product or bundle must be specified. */
  bundles?: InputMaybe<Array<FavoriteBundleLineItemInput>>;
  /** Name of the favorite order */
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** The platform orderId that brand may associate with the favorite order */
  orderId?: InputMaybe<Scalars['UUID']['input']>;
  /** The list of product line items in the favorite order. At least one product or bundle must be specified. */
  products?: InputMaybe<Array<FavoriteProductLineItemInput>>;
};

/** Result of addFavoriteOrder mutation */
export type AddFavoriteOrderResponse = AddCustomerFavoriteOrderSuccess | CustomerNotFoundError | FavoriteOrderLimitReachedError | NoFavoriteOrderLineItemsError;

/** Input type for addFavoriteStore */
export type AddFavoriteStoreInput = {
  /** Optional name of the favorite store */
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** Number of the store */
  storeNumber: Scalars['ExternalID']['input'];
};

/** Result of addFavoriteStore mutation processing */
export type AddFavoriteStoreResponse = AddCustomerFavoriteStoreSuccess | CustomerNotFoundError | FavoriteStoreAlreadyExistsError | FavoriteStoreLimitReachedError | StoreNotFoundError;

export type AddFundsPaymentMethodInput = {
  /** The gift card amount and currency code to purchase */
  amount: MoneyInput;
  /** A tokenized payment representing the purchasing payment method details */
  paymentToken: Scalars['String']['input'];
};

/** Amount, Payment Method, and target account for adding funds to a gift card */
export type AddFundsToGiftCardInput = {
  /** The payment method used to add funds to a gift card */
  paymentMethod: AddFundsPaymentMethodInput;
  /** The target gift card account to load funds */
  targetAccount: TargetGiftCardAccount;
};

/** A union of the possible responses for purchasing a gift card */
export type AddFundsToGiftCardResponse = AddFundsToGiftCardSuccess | AddGiftCardFundsError | GiftCardPurchaseDeclineError | PaymentProcessorError | PaymentSessionNotFoundError;

/** A successful fund load to a target gift card account */
export type AddFundsToGiftCardSuccess = {
  __typename?: 'AddFundsToGiftCardSuccess';
  /** New balance details */
  balance: GiftCardBalance;
  /** If target account is a saved payment method, method will be returned */
  paymentMethod?: Maybe<SavedGiftCard>;
};

/** An error for a load funds operation */
export type AddGiftCardFundsError = Error & {
  __typename?: 'AddGiftCardFundsError';
  /** Error message */
  message: Scalars['String']['output'];
};

/** Input for adding line items to a cart. */
export type AddLineItemsToCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  /**
   * List of line items (products or bundles) to add to the cart.
   * Preserves the order provided by the caller, unlike the deprecated `products` and `bundles` fields.
   */
  lineItems?: InputMaybe<Array<CartLineItemInput>>;
  /** Whether or not to reject the mutation if the resulting cart is unorderable */
  raiseOnConflict?: InputMaybe<Scalars['Boolean']['input']>;
};

export type AddLineItemsToCartResponse = AddLineItemsToCartSuccess | CartMutationConflictError | CartNotLocalizedError | NoMenuForStoreError | StoreNotFoundError;

export type AddLineItemsToCartSuccess = {
  __typename?: 'AddLineItemsToCartSuccess';
  cart: Cart;
};

/** An error for a payment save operation */
export type AddSavedPaymentMethodError = Error & {
  __typename?: 'AddSavedPaymentMethodError';
  /** Error message */
  message: Scalars['String']['output'];
  /** Error reason code */
  reasonCode?: Maybe<Scalars['String']['output']>;
};

/** A successful payment method save */
export type AddSavedPaymentMethodSuccess = {
  __typename?: 'AddSavedPaymentMethodSuccess';
  /** The saved payment method details */
  paymentMethod?: Maybe<CustomerSavedPaymentMethod>;
};

/** An address represents a series of information to a location. */
export type Address = {
  /** The first line of the address. Typically the street address or PO Box number. */
  address1?: Maybe<Scalars['String']['output']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: Maybe<Scalars['String']['output']>;
  /** The name of the city, district, village, or town. */
  city?: Maybe<Scalars['String']['output']>;
  /** The two-letter country of the address. */
  countryCode?: Maybe<CountryCode>;
  /** Contact phone number associated with the address. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** The zip or postal code of the address. */
  postalCode?: Maybe<Scalars['PostalCode']['output']>;
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state?: Maybe<Scalars['String']['output']>;
};

export type AddressReferenceInput = {
  addressId: Scalars['UUID']['input'];
};

/** Saved payment method details specific to the Adyen payment processor */
export type AdyenSavedPaymentData = PaymentProcessorSavedPaymentData & {
  __typename?: 'AdyenSavedPaymentData';
  /** The payment processor for the saved payment record */
  processorType: PaymentProcessor;
  /** Saved payment method recurring models supported by the processor */
  supportedRecurringProcessingModels: Array<AdyenSupportedRecurringProcessingModels>;
  /** The type of the saved payment method */
  type: Scalars['String']['output'];
};

/** Defines an Adyen recurring payment type */
export enum AdyenSupportedRecurringProcessingModels {
  /** Card details are stored to enable one-click or omnichannel journeys, or simply to streamline the checkout process. Any subscription not following a fixed schedule is also considered a card-on-file transaction */
  CardOnFile = 'CARD_ON_FILE',
  /** A transaction for a fixed or variable amount, which follows a fixed schedule */
  Subscription = 'SUBSCRIPTION',
  /** Transaction that occurs on a non-fixed schedule and/or have variable amounts */
  UnscheduledCardOnFile = 'UNSCHEDULED_CARD_ON_FILE'
}

/** Enum of all possible roles that can be assigned to an Agent. */
export enum AgentRole {
  /** BYTE_CONNECT_CONTRIBUTOR */
  ByteConnectContributor = 'BYTE_CONNECT_CONTRIBUTOR',
  /** BYTE_CONNECT_OWNER */
  ByteConnectOwner = 'BYTE_CONNECT_OWNER',
  /** BYTE_CONNECT_READER */
  ByteConnectReader = 'BYTE_CONNECT_READER',
  /** CUSTOMER_SUPPORT_CONTRIBUTOR */
  CustomerSupportContributor = 'CUSTOMER_SUPPORT_CONTRIBUTOR',
  /** CUSTOMER_SUPPORT_OWNER */
  CustomerSupportOwner = 'CUSTOMER_SUPPORT_OWNER',
  /** CUSTOMER_SUPPORT_READER */
  CustomerSupportReader = 'CUSTOMER_SUPPORT_READER',
  /** DEVELOPER_CONTRIBUTOR */
  DeveloperContributor = 'DEVELOPER_CONTRIBUTOR',
  /** DEVELOPER_OWNER */
  DeveloperOwner = 'DEVELOPER_OWNER',
  /** DEVELOPER_READER */
  DeveloperReader = 'DEVELOPER_READER',
  /** DEVICES_CONTRIBUTOR */
  DevicesContributor = 'DEVICES_CONTRIBUTOR',
  /** DEVICES_OWNER */
  DevicesOwner = 'DEVICES_OWNER',
  /** DEVICES_READER */
  DevicesReader = 'DEVICES_READER',
  /** MENUS_CONTRIBUTOR */
  MenusContributor = 'MENUS_CONTRIBUTOR',
  /** MENUS_OWNER */
  MenusOwner = 'MENUS_OWNER',
  /** MENUS_READER */
  MenusReader = 'MENUS_READER',
  /** ORG_ADMIN */
  OrgAdmin = 'ORG_ADMIN',
  /** ORG_READER */
  OrgReader = 'ORG_READER',
  /** PROMOTIONS_CONTRIBUTOR */
  PromotionsContributor = 'PROMOTIONS_CONTRIBUTOR',
  /** PROMOTIONS_OWNER */
  PromotionsOwner = 'PROMOTIONS_OWNER',
  /** PROMOTIONS_READER */
  PromotionsReader = 'PROMOTIONS_READER',
  /** STORES_CONTRIBUTOR */
  StoresContributor = 'STORES_CONTRIBUTOR',
  /** STORES_OWNER */
  StoresOwner = 'STORES_OWNER',
  /** STORES_READER */
  StoresReader = 'STORES_READER',
  /** TAXES_CONTRIBUTOR */
  TaxesContributor = 'TAXES_CONTRIBUTOR',
  /** TAXES_OWNER */
  TaxesOwner = 'TAXES_OWNER',
  /** TAXES_READER */
  TaxesReader = 'TAXES_READER'
}

/** A pricing effect that takes a fixed amount of the price off the item/order. */
export type AmountOffPromotion = {
  __typename?: 'AmountOffPromotion';
  /** The amount to take off the item/order. */
  amount: Money;
};

export type ApplyOfferToCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  loyaltyOfferId: Scalars['ExternalID']['input'];
  /** Whether or not to reject the mutation in case of error */
  raiseOnWarning?: Scalars['Boolean']['input'];
};

export type ApplyOfferToCartResponse = ApplyOfferToCartSuccess | CartNotLocalizedError | LoyaltyOfferNotFoundError | PromotionApplicationError | PromotionNotFoundForLoyaltyError;

export type ApplyOfferToCartSuccess = {
  __typename?: 'ApplyOfferToCartSuccess';
  cart: Cart;
};

export type ApplyPromoCodeToCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  code: Scalars['NonEmptyString']['input'];
  /** Whether or not to reject the mutation in case of error */
  raiseOnWarning?: Scalars['Boolean']['input'];
};

export type ApplyPromoCodeToCartResponse = ApplyPromoCodeToCartSuccess | CartNotLocalizedError | PromotionApplicationError | RedemptionCodeNotFoundError | UnknownPromotionError;

export type ApplyPromoCodeToCartSuccess = {
  __typename?: 'ApplyPromoCodeToCartSuccess';
  cart: Cart;
};

/** Authenticator result of setup (attestation ceremony) */
export type AuthenticatorResultDescriptionSetupInput = {
  /** The CBOR encoded attestation structure */
  attestationObject: Scalars['NonEmptyString']['input'];
  /** Information on public key that was setup. It contains base64url encoded challenge, origin, type of call etc. */
  clientDataJSON: Scalars['NonEmptyString']['input'];
};

/** Authenticator selection preferences */
export type AuthenticatorSelection = {
  __typename?: 'AuthenticatorSelection';
  /** Options of enforcing creation of discoverable credentials. Currently always set to 'false' */
  requireResidentKey: Scalars['Boolean']['output'];
  /** Client-side discoverable key stored on the device */
  residentKey?: Maybe<Scalars['String']['output']>;
  /** User verification requirement */
  userVerification?: Maybe<Scalars['String']['output']>;
};

/** No authorization found for attempted operation */
export type AuthorizationNotFoundError = Error & {
  __typename?: 'AuthorizationNotFoundError';
  /** Error message */
  message: Scalars['String']['output'];
};

/**
 * Object representing what the effect of this order will have on a user's loyalty account
 * "Earned" being how much a metric will increment as a result of this order
 * "Burned" being how many a metric will decrement as a result of this order
 */
export type AuthorizeLoyaltyMetricsValue = {
  __typename?: 'AuthorizeLoyaltyMetricsValue';
  burned: Scalars['NonNegativeInt']['output'];
  earned: Scalars['NonNegativeInt']['output'];
};

/** An input type representing a payment method to authorize */
export type AuthorizePaymentMethodInput = {
  /** The amount and currency code to authorize */
  amount: MoneyInput;
  /** A tokenized payment token representing the payment method details */
  paymentToken: Scalars['String']['input'];
};

/** Accepted bank card types */
export enum BankCardType {
  /** American Express */
  Amex = 'AMEX',
  /** Carnet */
  Carnet = 'CARNET',
  /** Diner's Club */
  DinersClub = 'DINERS_CLUB',
  /** Discover */
  Discover = 'DISCOVER',
  /** Gift Card */
  GiftCard = 'GIFT_CARD',
  /** Mastercard */
  Mastercard = 'MASTERCARD',
  /** When bank card type cannot be determined */
  Unknown = 'UNKNOWN',
  /** Visa */
  Visa = 'VISA'
}

/** The details for a batch payment authorization transaction */
export type BatchPaymentAuthorization = {
  __typename?: 'BatchPaymentAuthorization';
  /** Total amount and currency code for the batch authorization transaction */
  amount: Money;
  /** Any amount uncovered by the provided payment method. This is for informational purposes to the requestor. Amounts authorized below the requested amount are treated as a decline */
  amountDue?: Maybe<Money>;
  /** List of authorizations processed in the batch */
  authorizations: PaymentAuthorizationConnection;
  /** The batch authorization identifier */
  batchId: Scalars['String']['output'];
  /** The batch authorization status */
  status: PaymentApprovalStatus;
};


/** The details for a batch payment authorization transaction */
export type BatchPaymentAuthorizationAuthorizationsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};

/** The input type for a storefront card capture session operation */
export type BeginCardCaptureInput = {
  /** The customer email address for the session */
  email?: InputMaybe<Scalars['EmailAddress']['input']>;
  /** The locale to localize to for the session */
  localeCode: Scalars['String']['input'];
  /** The payment flow for the session */
  pageType?: InputMaybe<PageType>;
  /** The payment method type to initiate a session for */
  paymentMethodType: PaymentMethodType;
};

/** A union of the possible reponses from a card capture session operation */
export type BeginCardCaptureResponse = BeginCardCaptureSuccess | PaymentCustomerCreateError | PaymentProcessorError;

/** A successful card capture session response */
export type BeginCardCaptureSuccess = {
  __typename?: 'BeginCardCaptureSuccess';
  /** The processor ID */
  processorId: Scalars['String']['output'];
  /** Processor-specific metadata for the form initialization */
  processorScriptConfig: Scalars['String']['output'];
  /** Any code required to bootstrap the form */
  processorScriptSource: Scalars['String']['output'];
};

export type BeginCartPaymentSessionInput = {
  /** The application type or name initiating the session */
  appType?: InputMaybe<Scalars['String']['input']>;
  channel?: SalesChannel;
  /** Client device making the request */
  device: PaymentSessionDeviceInput;
  /** The requested paymentmethods for a session */
  paymentMethods: Array<PaymentMethodAmountInput>;
};

export type BeginCartPaymentSessionResponse = BeginCartPaymentSessionSuccess | CartNotLocalizedError | PaymentSessionConfigurationError | ProcessorSessionInputError;

/** A successful cart payment session response. */
export type BeginCartPaymentSessionSuccess = {
  __typename?: 'BeginCartPaymentSessionSuccess';
  /** Session config for payment sdk operations */
  sessionConfig: Scalars['String']['output'];
  /** Identifier for the payment session */
  sessionId: Scalars['ID']['output'];
  /**
   * Token identifying the payment session
   * @deprecated Use sessionId instead. Effective July 2024
   */
  sessionToken: Scalars['String']['output'];
};

/** Customer details for the payment session */
export type BeginPaymentSessionCustomerInput = {
  /** The customer email address for the session */
  email?: InputMaybe<Scalars['EmailAddress']['input']>;
  /** Customer first name */
  firstName?: InputMaybe<Scalars['String']['input']>;
  /** Customer type designation integrations */
  isGuest: Scalars['Boolean']['input'];
  /** Customer last name */
  lastName?: InputMaybe<Scalars['String']['input']>;
  /** The customer phone number for the session */
  phoneNumber?: InputMaybe<Scalars['PhoneNumber']['input']>;
  /** Customer registration date - null for guest users */
  registrationDate?: InputMaybe<Scalars['DateTime']['input']>;
};

/** A collection of device metadata for a payment session */
export type BeginPaymentSessionInput = {
  /** The intended amount to pay for with this payment session */
  amount?: InputMaybe<MoneyInput>;
  /** The application type or name initiating the session */
  appType?: InputMaybe<Scalars['String']['input']>;
  /** Customer details for fraud detection */
  customer?: InputMaybe<BeginPaymentSessionCustomerInput>;
  /** Device information for fraud detection */
  device?: InputMaybe<PaymentSessionDeviceInput>;
  /** The requested paymentmethods for a session */
  paymentMethods: Array<PaymentMethodType>;
  /** Payment session store number */
  storeNumber?: InputMaybe<Scalars['ExternalID']['input']>;
};

/** A union of the possible response types from beginning a payment session */
export type BeginPaymentSessionResponse = BeginPaymentSessionSuccess | CybersourceCaptureContextTokenExpiredError | CybersourceCaptureContextTokenInvalidError | PaymentSessionConfigurationError;

/** A successful payment session response */
export type BeginPaymentSessionSuccess = {
  __typename?: 'BeginPaymentSessionSuccess';
  /**
   * Processor used for the payment session
   * @deprecated use session.processor
   */
  processor: PaymentProcessor;
  /** Payment session customer & device details */
  session?: Maybe<PaymentSession>;
  /** Payment session configuration */
  sessionConfig: Scalars['String']['output'];
  /**
   * Token identifying the payment session
   * @deprecated use session.sessionId
   */
  sessionToken: Scalars['String']['output'];
};

/** A promotion effect that is applied to a below line item. */
export type BelowLineItemPromotionEffect = {
  __typename?: 'BelowLineItemPromotionEffect';
  /** The type of below line item. */
  belowLineItemType: PromotionCartBelowLineItemTarget;
  /** The effect identifier. */
  effectId: Scalars['UUID']['output'];
  /** The effect the promotion has on the order's price. */
  pricingEffect: BelowLineItemPromotionPricingEffect;
};

/** The possible types of pricing effects a Promotion may have at the below line item level. */
export type BelowLineItemPromotionPricingEffect = AmountOffPromotion | FixedPricePromotion | PercentOffPromotion;

/**
 * The acceptingDonations flag on donationBeneficiary is set to FALSE.
 * Prompt Customer to change beneficiary or set donation value to 0.
 */
export type BeneficiaryNotAcceptingDonations = OrderabilityConflict & {
  __typename?: 'BeneficiaryNotAcceptingDonations';
  donationBeneficiary: DonationBeneficiary;
  message: Scalars['String']['output'];
};

export type BeneficiaryNotFoundError = Error & {
  __typename?: 'BeneficiaryNotFoundError';
  donationBeneficiaryId: Scalars['ExternalID']['output'];
  message: Scalars['String']['output'];
};

/** Represents date of birth */
export type Birthday = {
  __typename?: 'Birthday';
  /** Day of birth */
  day?: Maybe<Scalars['Int']['output']>;
  /** Month of birth */
  month?: Maybe<Scalars['Int']['output']>;
  /** Year of birth */
  year?: Maybe<Scalars['Int']['output']>;
};

export type BirthdayInput = {
  day?: InputMaybe<Scalars['PositiveInt']['input']>;
  month?: InputMaybe<Scalars['PositiveInt']['input']>;
  year?: InputMaybe<Scalars['PositiveInt']['input']>;
};

/** An entity representing a combination of products sold together. */
export type Bundle = HasMetafields & Node & {
  __typename?: 'Bundle';
  /** Data for determining whether this bundle is available for sale. */
  availability: ItemAvailability;
  /**
   * Indicate if this bundle has been flagged as blackout for this store. Blacked out items are those that are removed from sale by store management for operational reasons.
   * @deprecated Use 'bundleBlackoutExpiry' instead. If bundleBlackoutExpiry is null, the bundle is not in black out.
   */
  blackout: Scalars['Boolean']['output'];
  /**
   * The time at which 'blackout' will expire.
   * @deprecated Use 'bundleBlackoutExpiry' instead.
   */
  blackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier defined by the brand for this bundle */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this bundle */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this bundle */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Brand-provided keywords used to denote this bundle as part of some arbitrary classification of bundles. E.g 'sandwich-combo' to denote a bundle that offers a sandwich along with a side. */
  brandTags: Array<Scalars['String']['output']>;
  /** The time at which bundle 'blackout' will expire. If null, the bundle is not in black out. */
  bundleBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** The brand-provided, stable identifier for the bundle. Must be unique to the menu. */
  bundleCode: Scalars['ExternalID']['output'];
  /** The categories this bundle is a member of. */
  categories: Array<Category>;
  /** The different choices a customer can make for this bundle. */
  choices: Array<BundleChoice>;
  /** The description of this Bundle */
  description?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  /** All images associated with this bundle. */
  images: Array<Image>;
  /** Legal disclaimers associated with this bundle. */
  legalText?: Maybe<Scalars['String']['output']>;
  /** Maximum number of times this bundle allowed to be added to a cart. */
  maxCartQuantityAllowed?: Maybe<Scalars['PositiveInt']['output']>;
  /** The menu this bundle belongs to. */
  menu: Menu;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The customer-facing display name of the bundle. */
  name?: Maybe<Scalars['String']['output']>;
  /** Nutrition information for this bundle */
  nutritionInformation: Array<Scalars['String']['output']>;
  /** The price of this bundle not including the possible upcharges from selecting particular variants. */
  price: Money;
  /** The pricing mode for the bundle. */
  pricingMode: BundlePricingMode;
  /** The pricing mode settings for the bundle. */
  pricingModeSettings?: Maybe<BundlePricingModeSettings>;
  /** The primary image for this bundle. */
  primaryImage?: Maybe<Image>;
  /** Keywords used to identify a bundle as potentially being eligible for particular promotions. */
  promoTags: Array<Scalars['String']['output']>;
  /**
   * Indicate if a required choice (minAllowedSelection > 0) in this bundle has every 'ProductVariant.blackout' field as true.
   * @deprecated Use 'requiredChoiceBlackoutExpiry' instead. If requiredChoiceBlackoutExpiry is null, the bundle's required choice is not in black out considering the possible filters.
   */
  requiredChoiceBlackout: Scalars['Boolean']['output'];
  /** The time at which 'requiredChoiceBlackout' will no longer be considered in blackout. */
  requiredChoiceBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Slug defined by the brand for this bundle */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
};


/** An entity representing a combination of products sold together. */
export type BundleMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** An entity representing a combination of products sold together. */
export type BundleMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** An entity representing a combination of products sold together. */
export type BundleRequiredChoiceBlackoutArgs = {
  considerDefaultModifierBlackout?: Scalars['Boolean']['input'];
  considerProductBlackout?: Scalars['Boolean']['input'];
  considerRequiredOptionValueBlackout?: Scalars['Boolean']['input'];
};


/** An entity representing a combination of products sold together. */
export type BundleRequiredChoiceBlackoutExpiryArgs = {
  considerDefaultModifierBlackout?: Scalars['Boolean']['input'];
  considerProductBlackout?: Scalars['Boolean']['input'];
  considerRequiredOptionValueBlackout?: Scalars['Boolean']['input'];
};

export type BundleAvailabilityDeadline = PickupDeadline & {
  __typename?: 'BundleAvailabilityDeadline';
  lineItem: CartLineItem;
  time: Scalars['DateTime']['output'];
};

export type BundleCategoryItem = {
  __typename?: 'BundleCategoryItem';
  bundle: Bundle;
};

/** Configuration for a choice that a customer can make as part of a bundle. */
export type BundleChoice = Node & {
  __typename?: 'BundleChoice';
  /**
   * The portion of the total bundle price allocated to this choice.
   * @deprecated Use 'allocatedPrices' instead
   */
  allocatedPrice?: Maybe<Money>;
  /** The allocated segments of the total bundle price assigned to the choice. */
  allocatedPrices?: Maybe<Array<Money>>;
  /** Brand-provided keywords used to denote this bundle choice as part of some classification of choices. */
  brandTags: Array<Scalars['String']['output']>;
  /** The bundle this bundle choice belongs to. */
  bundle: Bundle;
  /** The brand-provided, stable identifier for the product. Must be unique to the menu. */
  choiceCode: Scalars['ExternalID']['output'];
  /**
   * The default selection for this choice.
   * @deprecated Use defaultVariants. A choice may have multiple default selections.
   */
  defaultVariant?: Maybe<BundleProductVariant>;
  /** The default selections for this choice. */
  defaultVariants: Array<ChoiceVariant>;
  id: Scalars['ID']['output'];
  /** Images associated with this choice. */
  images: Array<Image>;
  /** The maximum number of selections that may be made as part of this choice. */
  maxAllowedSelections?: Maybe<Scalars['PositiveInt']['output']>;
  /** Query a single metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** Query a paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The number of selections that must be made as part of this choice. */
  minAllowedSelections: Scalars['NonNegativeInt']['output'];
  /** The customer-facing display name of the product. */
  name?: Maybe<Scalars['String']['output']>;
  /** The primary image associated with this choice. */
  primaryImage?: Maybe<Image>;
  /**
   * The products available within this choice.
   * @deprecated Use 'variants'.
   */
  products: Array<BundleProduct>;
  /** The product variants available within this choice. */
  variants: Array<ChoiceVariant>;
};


/** Configuration for a choice that a customer can make as part of a bundle. */
export type BundleChoiceMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** Configuration for a choice that a customer can make as part of a bundle. */
export type BundleChoiceMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** Configuration for a choice that a customer can make as part of a bundle. */
export type BundleChoiceVariantsArgs = {
  blackouts?: InputMaybe<BundleChoiceVariantBlackoutsInput>;
  variantCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};

/** The set of possible blackouts across a 'ChoiceVariant' to filter for. */
export type BundleChoiceVariantBlackoutsInput = {
  /** Filter for variants where 'ProductVariant.blackout' is the following. */
  blackout: Scalars['Boolean']['input'];
  /** Filter for variants where 'ProductVariant.defaultModifierBlackout' is the following. */
  defaultModifierBlackout: Scalars['Boolean']['input'];
  /** Filter for variants where 'ProductVariant.productBlackout' is the following. */
  productBlackout: Scalars['Boolean']['input'];
  /** Filter for variants where 'ProductVariant.requiredOptionValueBlackout' is the following. */
  requiredOptionValueBlackout: Scalars['Boolean']['input'];
};

/** The connection type for Bundle. */
export type BundleConnection = {
  __typename?: 'BundleConnection';
  /** A list of edges. */
  edges: Array<BundleEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type BundleEdge = {
  __typename?: 'BundleEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<Bundle>;
};

/** An valid bundle in the cart */
export type BundleLineItem = CartLineItem & {
  __typename?: 'BundleLineItem';
  /** Brand Specific Data added to the line item */
  allMetafields: Array<Metafield>;
  /** The configuration of the bundle that the customer is ordering */
  configuredBundle: ConfiguredBundle;
  /** The ID of the line item */
  lineItemId: Scalars['UUID']['output'];
  /**
   * Loyalty Offers applied to the line item
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer next in Promotions array instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  /** The name of the product or bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the line item prior to promotions & overrides being applied */
  originalPrice: Money;
  /** The amount the customer owes for a lineItem, fee, or subtotal overrided directly by brands. */
  override?: Maybe<CartLineItemOverride>;
  /** The final price of the line item */
  price: Money;
  /** Promotion requirements using instances of this line item */
  promotionRequiredItems: Array<CartLineItemPromotionRequiredItem>;
  /** Promotions Applied to instances of the line item */
  promotions: Array<CartLineItemPromotion>;
  /** How many of this line item the customer is ordering */
  quantity: Scalars['Int']['output'];
  /** Recommendation code for the bundle */
  recommendationCode?: Maybe<Scalars['ID']['output']>;
  /** Instructions left by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** Input for adding bundle lineItem to a cart */
export type BundleLineItemInput = {
  /** The configured bundle to add to the cart. */
  configuredBundle: ConfiguredBundleInput;
  /**
   * Brand-specific data to associate with this bundle line item.
   * Metafields are identified by a unique combination of key and namespace.
   * If duplicate key-namespace combinations are found, only the last occurrence will be saved.
   * Note: Bundle line items with identical configurations but different metafields will be treated as separate items and will not be merged together.
   */
  metafields?: InputMaybe<Array<MetafieldInput>>;
  /** How many of this bundle the customer is ordering. */
  quantity?: Scalars['PositiveInt']['input'];
  /** Recommendation code for the bundle */
  recommendationCode?: InputMaybe<Scalars['ID']['input']>;
  /** Any additional information about the bundle the customer wants to send to the kitchen. */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** The input for ordering menu bundles */
export type BundleOrderByInput = {
  /** Order menu bundles by its blackout expiry date */
  blackoutExpiry?: InputMaybe<Sort>;
  /** Order menu bundles by product's name */
  name?: InputMaybe<Sort>;
};

/** The pricing mode for a bundle. */
export enum BundlePricingMode {
  /** Allows a choice to inherit the price of the selected variant. */
  ConfiguredChoicePricing = 'CONFIGURED_CHOICE_PRICING',
  /** Discounts the cheapest selection by a given percent. */
  DiscountCheapestSelectionPercentOff = 'DISCOUNT_CHEAPEST_SELECTION_PERCENT_OFF',
  /** Discounts the cheapest selection to a given fixed amount. */
  DiscountCheapestSelectionSetFixed = 'DISCOUNT_CHEAPEST_SELECTION_SET_FIXED',
  /** Uses the fixed price. */
  Fixed = 'FIXED',
  /** Time-based pricing. */
  TimeBasedBundlePricing = 'TIME_BASED_BUNDLE_PRICING'
}

/** The pricing mode settings corresponding to a bundle pricing mode. */
export type BundlePricingModeSettings = ConfiguredChoicePricing | DiscountCheapestSelectionPercentOff | DiscountCheapestSelectionSetFixed | TimeBasedBundlePricing;

/** Configuration for a product that a customer can make as part of a bundle. */
export type BundleProduct = {
  __typename?: 'BundleProduct';
  /**
   * Default variant for the product.
   * @deprecated Use BundleChoice.defaultVariants. A choice may have multiple default selections.
   */
  defaultVariant?: Maybe<BundleProductVariant>;
  /** Product wihin the bundle. */
  product: Product;
  /** Variants for the product. */
  variants: Array<BundleProductVariant>;
};

/** The BundleProductVariant represents a product made up of one or more product options. */
export type BundleProductVariant = {
  __typename?: 'BundleProductVariant';
  /** The base price of the product variant. */
  upcharge: Money;
  /** The product variant that is part of this bundle */
  variant: ProductVariant;
};

export enum CacheControlScope {
  Private = 'PRIVATE',
  Public = 'PUBLIC'
}

/**
 * Object representing all metrics that may change as a result of a potential purchase.
 * "Points" are only supported for now but left as optional as future use cases may introduce
 * other metrics that are affected by a purchase
 */
export type CalculatedLoyaltyMetrics = {
  __typename?: 'CalculatedLoyaltyMetrics';
  points?: Maybe<CalculatedLoyaltyMetricsValue>;
};

/**
 * Object representing the value of a calculated metric
 * "Earned" being how many total points should be accrued given the point calculation inputs
 * "Burned" being how many total points were used as part of this potential purchase
 * "EarnedSources" A list of sources that contributed to the loyalty points earned
 */
export type CalculatedLoyaltyMetricsValue = {
  __typename?: 'CalculatedLoyaltyMetricsValue';
  /** The total number of points burned */
  burned: Scalars['NonNegativeInt']['output'];
  /** The total number of points earned based on the point calculation inputs. */
  earned: Scalars['NonNegativeInt']['output'];
  /** List of sources that contributed to the total loyalty points earned. */
  earnedSources: Array<LoyaltyMetricSource>;
};

export type CancelOwnOrderInput = {
  orderId: Scalars['UUID']['input'];
  reason?: InputMaybe<Scalars['NonEmptyString']['input']>;
};

export type CancelOwnOrderResponse = CancelOwnOrderSuccess | InvalidOrderTransitionError | OrderNotCancelableError | OrderNotFoundError;

/** A type representing a request to cancel an order has succeeded */
export type CancelOwnOrderSuccess = {
  __typename?: 'CancelOwnOrderSuccess';
  /** Associated order. */
  order: CustomerOrder;
};

/**
 * The provider could not make a delivery to this address.
 * This could be because the provider does not service the area. Or the delivery address might be an invalid format.
 * If the city, state, or address1 are empty strings, this will lead to an invalid format and a delivery will not be able to be made for that address.
 */
export type CannotDeliverToAddressError = Error & {
  __typename?: 'CannotDeliverToAddressError';
  address: DeliveryAddress;
  message: Scalars['String']['output'];
};

/** Holds a customer's selections for an order, and prices & validates the selection */
export type Cart = {
  /** Loyalty details that have been applied to the cart */
  appliedLoyalty: CartAppliedLoyalty;
  /**
   * DEPRECATED: Use in the future Cart.promotions instead.
   * Effects that ended up in the cart after applying promotions,
   * are not promotions themselves and do not contain any data
   * (an array of required items as Cart.promotions does)
   * about required items.
   * @deprecated Use Cart.promotions Instead
   */
  appliedPromotions: Array<CartAppliedPromotion>;
  /** Non-product expenses incurred on the cart */
  belowLineItems: CartBelowLineItems;
  /** The ID of the cart */
  cartId: Scalars['UUID']['output'];
  /** The sales channel for the cart */
  channel: SalesChannel;
  /** The Time the cart was created */
  createdAt: Scalars['DateTime']['output'];
  /** Delivery Provider */
  deliveryProvider?: Maybe<DeliveryProvider>;
  /** The pick up time estimated by delivery provider. */
  estimatedDeliveryPickupTime?: Maybe<Scalars['DateTime']['output']>;
  /** The time the customer is expected to receive the order */
  estimatedPromisedTime: Scalars['DateTime']['output'];
  /** Represents the method by which the order should be handed over; the specific type varies based on the handmode enum value specified in the input */
  handoffMode?: Maybe<CartHandoffMode>;
  /**
   * BETA: Integration with the new Recommendations Service is WIP.
   *
   * Recommendation Data being returned by the Customer Intelligence Engine
   */
  itemRecommendations: CartItemRecommendations;
  /** The latest time the cart can be picked up from the store */
  latestPickup?: Maybe<PickupDeadline>;
  /** The items in the cart */
  lineItems: Array<CartLineItem>;
  /** Fetch a metafield in the cart */
  metafield?: Maybe<Metafield>;
  /** Search for multiple Metafields in the cart */
  metafields: MetafieldConnection;
  /** The occasion the cart is localized to */
  occasion?: Maybe<StoreOccasion>;
  /** Pricing overrides applied to the cart */
  overrides: Array<CartOverride>;
  /** The customer account that the cart belongs to */
  owner: Customer;
  /** Payments that have been added to the cart */
  paymentMethods: Array<CartPaymentMethod>;
  /** Previous order ID */
  previousOrderId?: Maybe<Scalars['UUID']['output']>;
  /**
   * Instances of a Promotions that have been applied to the cart.
   * If a promotion is applied more than once to the cart, there will be
   * multiple entries, with a unique cartPromotionId.
   */
  promotions: Array<CartPromotion>;
  /** Contact details of the person receiving the order */
  recipient?: Maybe<CartOrderRecipient>;
  /**
   * DEPRECATED: Use Cart.itemRecommendations.mode instead
   * BETA: The new Recommendations Service is WIP.  This field will return null until the service has been deployed to the environment & tested
   *
   * The mode by which recommendations should be made to the client when using the Yum Recommendations Service.  To train the ML model, key off this enum to determine if/how recommendations should be presented to the client.
   *
   * PERSONALIZED: UI should display items from the recommendedItems array
   * DEFAULT: UI should display static recommendations from CMS
   * DISABLED: UI should not display any recommendations
   *
   * If this mode is null, this signifies that the recommendations service is not returning data.
   * @deprecated Use Cart.itemRecommendations.mode instead
   */
  recommendationMode?: Maybe<CartRecommendationMode>;
  /**
   * DEPRECATED: Use Cart.itemRecommendations.items instead
   * BETA: The new Recommendations Service is WIP.  This field will return empty until the service has been deployed to the environment & tested
   *
   * Products/Bundles that have been recommended based on lineItems in cart
   * @deprecated Use Cart.itemRecommendations.items instead
   */
  recommendedItems: Array<RecommendedCartItem>;
  /** The time the customer requested to receive their food. */
  requestedTime?: Maybe<Scalars['DateTime']['output']>;
  /** The store the cart is localized to */
  store?: Maybe<Store>;
  /** How much the customer owes for this order */
  total: Money;
  /** The time the cart was last updated */
  updatedAt: Scalars['DateTime']['output'];
  /**
   * Notifications that might required the customer's attention
   * See Guide for more details: https://yumkb.yumconnect.dev/docs/Guides/Commerce/Cart/Warnings
   */
  warnings: Array<CartWarning>;
};


/** Holds a customer's selections for an order, and prices & validates the selection */
export type CartItemRecommendationsArgs = {
  recommendationModelId?: InputMaybe<Scalars['ID']['input']>;
};


/** Holds a customer's selections for an order, and prices & validates the selection */
export type CartMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** Holds a customer's selections for an order, and prices & validates the selection */
export type CartMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** An Effect which Promotion has on the Cart and that have been applied to a fee */
export type CartAppliedFeePromotion = CartAppliedPromotion & {
  __typename?: 'CartAppliedFeePromotion';
  /**
   * The LoyaltyOffer that was used to apply this instance of the promotion.
   * Will be null if an offer was not used for this instance.
   */
  appliedLoyaltyOffer?: Maybe<CartAppliedLoyaltyOffer>;
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Promotion description */
  description?: Maybe<Scalars['String']['output']>;
  /** The promotion pricing effect */
  effect: CartBelowLineItemPromotionPricingEffect;
  /** The type of fee (i.e. delivery fee, service fee, etc) */
  feeType: FeeType;
  /**
   * DEPRECATED.  Use appliedLoyaltyOffer instead.
   * Loyalty Offers associated with a fee.  This will always be of length 1
   * because only 1 offer can be applied on each fee.
   * @deprecated use appliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffers: Array<CartFeeLevelLoyaltyOffer>;
  /** Promotion name */
  name: Scalars['String']['output'];
  /** Promotion entity that represents a discount strategy with a set of restriction criteria (requirements) and effects */
  promotion?: Maybe<Promotion>;
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
  /** Whether the promotion is removable */
  removable: Scalars['Boolean']['output'];
  /** Whether the promotion is satisfied */
  satisfied: Scalars['Boolean']['output'];
  /** The group for the promotion */
  serializedCodeGroup?: Maybe<PromotionSerializedCodeGroup>;
};

/** A Promotion Effect that has been applied to a fee */
export type CartAppliedFeePromotionEffect = CartAppliedPromotionEffect & {
  __typename?: 'CartAppliedFeePromotionEffect';
  /** Details about the promotion Pricing Effect */
  effect: CartBelowLineItemPromotionPricingEffect;
  /** The effect identifier. */
  effectId: Scalars['UUID']['output'];
  /** The affected fee type */
  feeType: FeeType;
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** An Effect which Promotion has on the Cart and has been applied to a line item */
export type CartAppliedLineItemLevelPromotion = CartAppliedPromotion & {
  __typename?: 'CartAppliedLineItemLevelPromotion';
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  effect: CartItemLevelPromotionPricingEffect;
  lineItems: Array<CartLineItem>;
  /**
   * DEPRECATED.  Use appliedLoyaltyOffer instead.
   * @deprecated use appliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  name: Scalars['String']['output'];
  promotion?: Maybe<Promotion>;
  /** The total amount of promotion adjustments across all line items that were affected */
  promotionAmount: Money;
  removable: Scalars['Boolean']['output'];
  satisfied: Scalars['Boolean']['output'];
  serializedCodeGroup?: Maybe<PromotionSerializedCodeGroup>;
};

/** A Promotion Effect that has been applied to a line item */
export type CartAppliedLineItemLevelPromotionEffect = CartAppliedPromotionEffect & {
  __typename?: 'CartAppliedLineItemLevelPromotionEffect';
  /** Details about the promotion Pricing Effect */
  effect: CartItemLevelPromotionPricingEffect;
  /** The effect identifier. */
  effectId: Scalars['UUID']['output'];
  /** The flag option indicates if the promotion is a distributed order-level promotion. */
  isOrderLevel?: Maybe<Scalars['Boolean']['output']>;
  /** The ID of the line item */
  lineItemId: Scalars['ID']['output'];
  /** The ID of the line item instance */
  lineItemInstanceId: Scalars['ID']['output'];
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** Loyalty data that has been applied to the cart */
export type CartAppliedLoyalty = {
  __typename?: 'CartAppliedLoyalty';
  /**
   * DEPRECATED
   * Use offers instead. This field will cause performance issues if used
   * @deprecated Use offers instead. Effective May 2024
   */
  loyaltyOffers: Array<CartLoyaltyOffer>;
  /**
   * Loyalty Offers that have been applied to the Cart.
   * If an offer is not able to be applied (it is no longer redeemable or active, or if the underlying promotion is not satisfied)
   * then it will not be in the applied loyalty offers array, and will instead be represented as a LoyaltyNotApplied Cart Warning.
   */
  offers: Array<CartAppliedLoyaltyOffer>;
};

/**
 * A Loyalty Offers that has been applied to the Cart.
 * If an offer is not able to be applied (it is no longer redeemable or active, or if the underlying promotion is not satisfied)
 * then it will not be in the applied loyalty offers array, and will instead be represented as a LoyaltyNotApplied Cart Warning.
 */
export type CartAppliedLoyaltyOffer = {
  __typename?: 'CartAppliedLoyaltyOffer';
  /** Categories the offer belongs to */
  categories: Array<Scalars['String']['output']>;
  /** The descriptiong of the offer */
  description?: Maybe<Scalars['String']['output']>;
  /** Offer Details */
  details?: Maybe<Scalars['String']['output']>;
  /** The url of the image */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** The id of the offer */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** The id of the reward used for this offer */
  loyaltyRewardId?: Maybe<Scalars['ExternalID']['output']>;
  /** Any metadata associated with the offer */
  metadata?: Maybe<Scalars['String']['output']>;
  /** The loyalty metric type */
  metricType: LoyaltyMetricType;
  /** The loyalty metric value */
  metricValue: Scalars['NonNegativeInt']['output'];
  /** The Promotion associated with this offer */
  promotion: CartPromotion;
  /** The url of the thumbnail */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** The title of the offer */
  title?: Maybe<Scalars['String']['output']>;
};

/** An Effect which Promotion has on the Cart and has been applied to the subtotal */
export type CartAppliedOrderLevelPromotion = CartAppliedPromotion & {
  __typename?: 'CartAppliedOrderLevelPromotion';
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  effect: CartOrderLevelPromotionPricingEffect;
  /**
   * DEPRECATED.  Use appliedLoyaltyOffer instead.
   * @deprecated use appliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffers: Array<CartOrderLevelLoyaltyOffer>;
  name: Scalars['String']['output'];
  promotion?: Maybe<Promotion>;
  promotionAmount: Money;
  removable: Scalars['Boolean']['output'];
  satisfied: Scalars['Boolean']['output'];
  serializedCodeGroup?: Maybe<PromotionSerializedCodeGroup>;
};

/** A Promotion Effect that has been applied to the subtotal */
export type CartAppliedOrderLevelPromotionEffect = CartAppliedPromotionEffect & {
  __typename?: 'CartAppliedOrderLevelPromotionEffect';
  /** Details about the promotion Pricing Effect */
  effect: CartOrderLevelPromotionPricingEffect;
  /** The effect identifier. */
  effectId: Scalars['UUID']['output'];
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** An Effect which Promotion has on the Cart and that has been added to the cart */
export type CartAppliedPromotion = {
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  loyaltyOffers: Array<CartLoyaltyOffer>;
  name: Scalars['String']['output'];
  promotion?: Maybe<Promotion>;
  /** The total amount of promotion adjustments */
  promotionAmount: Money;
  removable: Scalars['Boolean']['output'];
  satisfied: Scalars['Boolean']['output'];
};

/** An Effect of a Promotion that has been applied to the cart */
export type CartAppliedPromotionEffect = {
  /** The effect identifier. */
  effectId: Scalars['UUID']['output'];
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** The possible cart-specific types of pricing effects a Promotion may have at the item level. */
export type CartBelowLineItemPromotionPricingEffect = AmountOffPromotion | FixedPricePromotion | PercentOffPromotion;

/** Non-product expenses incurred on the cart */
export type CartBelowLineItems = {
  __typename?: 'CartBelowLineItems';
  /** The array of donations added to the cart. */
  donations: Array<CartDonation>;
  /** A fee items applied to the cart. */
  fees: Array<CartFee>;
  /** The sum total of the line items based on menu prices */
  originalSubtotal: Money;
  /** The sum total of the line items before taxes and fees and after adjustments */
  subtotal: Money;
  /** A tax items applied to the cart. */
  taxes: Array<CartTax>;
  /** A tip applied to the cart. */
  tip?: Maybe<Money>;
};

/**
 * A line item contains a bundle that is out of stock.
 * Prompt Customer to remove the InvalidBundle LineItem.
 */
export type CartBundleBlackout = OrderabilityConflict & {
  __typename?: 'CartBundleBlackout';
  lineItem: InvalidBundleLineItem;
  message: Scalars['String']['output'];
  reason: MenuItemBlackoutReason;
};

/**
 * A line item in the cart contains a bundle that contains a choice that is not on the menu.
 * Prompt Customer to update the NonExistent LineItem.
 */
export type CartBundleChoiceDoesNotExist = OrderabilityConflict & {
  __typename?: 'CartBundleChoiceDoesNotExist';
  choiceCode: Scalars['ExternalID']['output'];
  message: Scalars['String']['output'];
};

/**
 * A line item in the cart contains a bundle that contains a product that is not on the menu.
 * Prompt Customer to update the NonExistent LineItem.
 */
export type CartBundleChoiceProductDoesNotExist = OrderabilityConflict & {
  __typename?: 'CartBundleChoiceProductDoesNotExist';
  message: Scalars['String']['output'];
  productCode: Scalars['ExternalID']['output'];
};

/**
 * Cart Reference time is outside the line item bundle choice product availability schedule.
 * Prompt Customer to update the Invalid LineItem or choose a requestedTime inside the availability schedule.
 */
export type CartBundleChoiceProductNotInTimeWindow = OrderabilityConflict & {
  __typename?: 'CartBundleChoiceProductNotInTimeWindow';
  lineItemId: Scalars['UUID']['output'];
  message: Scalars['String']['output'];
  product: Product;
};

/**
 * The Delivery Provider is unable to deliver to the address. This may be temporary due to lack of drivers.
 * Prompt Customer to choose a different provider or localize to another store/occasion.
 */
export type CartCannotDeliverToAddress = OrderabilityConflict & {
  __typename?: 'CartCannotDeliverToAddress';
  address: CartDeliveryAddress;
  cart: Cart;
  message: Scalars['String']['output'];
};

/**
 * A bundle choice product in the cart is unavailable or is temporarily out of stock.
 * Prompt Customer to remove or replace the unavailable bundle choice product.
 */
export type CartChoiceProductBlackout = OrderabilityConflict & {
  __typename?: 'CartChoiceProductBlackout';
  choice: BundleChoice;
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  product: Product;
  reason: MenuItemBlackoutReason;
};

/**
 * The customer does not have enough loyalty points to redeem the offers in the cart.
 * Prompt Customer to remove the loyalty offers from the cart.
 */
export type CartCustomerInsufficientLoyaltyMetrics = OrderabilityConflict & {
  __typename?: 'CartCustomerInsufficientLoyaltyMetrics';
  /**
   * The amount of available points the customer has to spend on a new order.
   * Calculated from Customer.loyaltyProfile.metricsSummary.points: (currentValue - holdValue)
   */
  availableValue: Scalars['NonNegativeInt']['output'];
  /** Error message describing the issue with the loyalty metrics */
  message: Scalars['String']['output'];
  /** The amount of points the customer needs in order to redeem all the applied loyalty offers in the cart (see cart.appliedLoyalty.offers) */
  requiredValue: Scalars['NonNegativeInt']['output'];
};

/** A customer address represents a series of information to a location. */
export type CartDeliveryAddress = Address & {
  __typename?: 'CartDeliveryAddress';
  /** The first line of the address. Typically the street address or PO Box number. */
  address1?: Maybe<Scalars['String']['output']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: Maybe<Scalars['String']['output']>;
  /** The name of the city, district, village, or town. */
  city?: Maybe<Scalars['String']['output']>;
  /** The name of the customer's company or organization. */
  company?: Maybe<Scalars['String']['output']>;
  /** The two-letter country of the address. */
  countryCode?: Maybe<CountryCode>;
  /** Instructions for the delivery driver i.e. ring doorbell */
  deliveryInstructions?: Maybe<Scalars['String']['output']>;
  /** External delivery zone not stored in Yum Platform that needs to be passed to POS. */
  externalDeliveryZoneCode?: Maybe<Scalars['ExternalID']['output']>;
  /** The type of location is used support additional address info such as dwelling code. */
  locationType?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Contact phone number associated with the address. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** The coordinates pinpointing to this location. */
  position?: Maybe<GeoJsonPoint>;
  /** The zip or postal code of the address. */
  postalCode?: Maybe<Scalars['PostalCode']['output']>;
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state?: Maybe<Scalars['String']['output']>;
};

/** Input for a customer address represents a series of information to a location. */
export type CartDeliveryAddressInput = {
  /** The first line of the address. Typically the street address or PO Box number. */
  address1?: InputMaybe<Scalars['String']['input']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: InputMaybe<Scalars['String']['input']>;
  /** The name of the city, district, village, or town. */
  city?: InputMaybe<Scalars['String']['input']>;
  /** The name of the customer's company or organization. */
  company?: InputMaybe<Scalars['String']['input']>;
  /** The two-letter country of the address. */
  countryCode?: InputMaybe<CountryCode>;
  /** Instructions for the delivery driver i.e. ring doorbell */
  deliveryInstructions?: InputMaybe<Scalars['String']['input']>;
  /** External delivery zone not stored in Yum Platform that needs to be passed to POS. */
  externalDeliveryZoneCode?: InputMaybe<Scalars['ExternalID']['input']>;
  /** The type of location is used support additional address info such as dwelling code. */
  locationType?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** Contact phone number associated with the address. */
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
  /** The coordinates pinpointing to this location. */
  position?: InputMaybe<GeoJsonPointInput>;
  /** The zip or postal code of the address. */
  postalCode?: InputMaybe<Scalars['PostalCode']['input']>;
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state?: InputMaybe<Scalars['String']['input']>;
};

/** Fields required on Cart Delivery Address that trigger the CartDeliveryAddressIsMissingRequiredFields conflict */
export enum CartDeliveryAddressMissingField {
  Address_1 = 'ADDRESS_1',
  City = 'CITY',
  CountryCode = 'COUNTRY_CODE',
  PostalCode = 'POSTAL_CODE',
  State = 'STATE'
}

export type CartDeliveryAddressMissingFieldsError = Error & {
  __typename?: 'CartDeliveryAddressMissingFieldsError';
  message: Scalars['String']['output'];
  missingFields: Array<CartDeliveryAddressMissingField>;
};

/**
 * Cart is localized to Delivery Occasion but Delivery Address was not provided.
 * Prompt Customer to add their delivery address or localize to any other than DELIVERY.
 */
export type CartDeliveryAddressNotProvided = OrderabilityConflict & {
  __typename?: 'CartDeliveryAddressNotProvided';
  cart: Cart;
  message: Scalars['String']['output'];
};

/**
 * The selected Delivery Provider is not supported at the store or has not been set up yet.
 * Prompt Customer to choose a different provider or localize to another store/occasion.
 */
export type CartDeliveryProviderInvalid = OrderabilityConflict & {
  __typename?: 'CartDeliveryProviderInvalid';
  cart: Cart;
  deliveryProvider: DeliveryProvider;
  message: Scalars['String']['output'];
};

/**
 * The Delivery Provider has returned an error when trying to estimate the delivery.
 * Prompt Customer to choose a different provider or localize to another store/occasion
 */
export type CartDeliveryProviderIsUnavailable = OrderabilityConflict & {
  __typename?: 'CartDeliveryProviderIsUnavailable';
  cart: Cart;
  message: Scalars['String']['output'];
};

/**
 * The selected Delivery Provider isEnabled flag is set to FALSE.
 * Prompt Customer to choose a different provider or localize to another store/occasion.
 */
export type CartDeliveryProviderNotEnabled = OrderabilityConflict & {
  __typename?: 'CartDeliveryProviderNotEnabled';
  cart: Cart;
  deliveryProvider: DeliveryProvider;
  message: Scalars['String']['output'];
};

/**
 * Cart is localized to Delivery Occasion but Delivery Provider in NULL.
 * Prompt Customer to choose a delivery provider.
 */
export type CartDeliveryProviderNotSelected = OrderabilityConflict & {
  __typename?: 'CartDeliveryProviderNotSelected';
  cart: Cart;
  message: Scalars['String']['output'];
};

export type CartDonation = {
  __typename?: 'CartDonation';
  amount: Money;
  beneficiary?: Maybe<StoreDonationBeneficiary>;
  donationBeneficiary: DonationBeneficiary;
};

/**
 * The cart donation amount is above the store donation beneficiary maximum donation.
 * Prompt Customer to reduce donation amount.
 */
export type CartDonationAboveMaximum = OrderabilityConflict & {
  __typename?: 'CartDonationAboveMaximum';
  donation: CartDonation;
  maximum: Money;
  message: Scalars['String']['output'];
};

/**
 * The cart donation amount is below the store donation beneficiary minimum donation.
 * Prompt Customer to increase the donation amount.
 */
export type CartDonationBelowMinimum = OrderabilityConflict & {
  __typename?: 'CartDonationBelowMinimum';
  donation: CartDonation;
  message: Scalars['String']['output'];
  minimum: Money;
};

export type CartDonationInput = {
  donationAmount?: InputMaybe<MoneyInput>;
  donationBeneficiaryId: Scalars['UUID']['input'];
};

export type CartFee = {
  __typename?: 'CartFee';
  /** Amount the customer owes for the fee */
  amount: Money;
  name: Scalars['String']['output'];
  /** Amount of the fee prior to any price adjustments */
  originalAmount: Money;
  override?: Maybe<CartFeeOverride>;
  promotion?: Maybe<CartAppliedFeePromotion>;
  type: FeeType;
};

/**
 * DEPRECATED
 * Use CartAppliedLoyaltyOffer instead. This structure will cause performance issues if used
 */
export type CartFeeLevelLoyaltyOffer = CartLoyaltyOffer & {
  __typename?: 'CartFeeLevelLoyaltyOffer';
  /**
   * DEPRECATED. Fee affected by the offer
   * @deprecated Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  fee: CartFee;
  /**
   * DEPRECATED. Whether the offer is active
   * @deprecated Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  isActive: Scalars['Boolean']['output'];
  /**
   * DEPRECATED. External entity that causes extra call to loyalty provider & increased latency
   * @deprecated Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffer: LoyaltyOffer;
};

export type CartFeeNotFoundError = Error & {
  __typename?: 'CartFeeNotFoundError';
  feeType: FeeType;
  message: Scalars['String']['output'];
};

export type CartFeeOverride = {
  __typename?: 'CartFeeOverride';
  amount: Money;
  reason?: Maybe<Scalars['String']['output']>;
  type: FeeType;
};

/** Additional specifications of how the customer would like to receive their order */
export type CartHandoffMode = {
  /** Mode to handoff the order */
  mode: HandoffMode;
};

/** The handoff mode is not enabled for the occasion. Will only return this conflict If The store occasion has handoffModes configured. */
export type CartHandoffModeNotEnabledForOccasion = OrderabilityConflict & {
  __typename?: 'CartHandoffModeNotEnabledForOccasion';
  /** The handoff mode that is set in the cart */
  handoffMode: CartHandoffMode;
  /** Error Message */
  message: Scalars['String']['output'];
  /** The occasion that the cart is localized to */
  occasion: StoreOccasion;
};

/**
 * DEPRECATED
 * Unapplied Promotions will be moved to the new WARNINGS array and
 * in the future will not longer be part of the CartAppliedPromotions interface.
 *
 * A Promotion that has been added to the cart but effects cannot be calculated
 * due to errors in the promotion setup, missing promotion target, or
 * redemption code not found.
 *
 * For missing promotions targets, this promotion can be used if the promotion target is
 * added to the cart.  All other instances of this error would not be salvagable,
 * and the promotion should be removed from the cart.
 */
export type CartInvalidAppliedPromotion = CartAppliedPromotion & {
  __typename?: 'CartInvalidAppliedPromotion';
  /**
   * The code used to redeem this promotion, if applicable.
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  /**
   * Description of the promotion
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  description?: Maybe<Scalars['String']['output']>;
  /**
   * Reason why the promotion cannot be applied
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  errorReason: Scalars['String']['output'];
  /**
   * List of loyalty offers associated with this promotion
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  loyaltyOffers: Array<CartUnredeemableLoyaltyOffer>;
  /**
   * Name of the promotion
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  name: Scalars['String']['output'];
  /**
   * The promotion
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  promotion?: Maybe<Promotion>;
  /**
   * The monetary value of the promotion
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  promotionAmount: Money;
  /**
   * Indicates whether the promotion can be removed from the cart
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  removable: Scalars['Boolean']['output'];
  /**
   * Indicates whether the promotion conditions are satisfied
   * @deprecated CartInvalidAppliedPromotion type DEPRECATED, It will be moved to the new WARNINGS array
   */
  satisfied: Scalars['Boolean']['output'];
};

/**
 * The Delivery Provider returned an error due to an invalid or missing recipient phone number.
 * Prompt Customer to update or correct the phone number.
 */
export type CartInvalidDeliveryPhoneNumber = OrderabilityConflict & {
  __typename?: 'CartInvalidDeliveryPhoneNumber';
  /**
   * Human-readable explanation of the conflict.
   * This may be used for logging/debugging.
   */
  message: Scalars['String']['output'];
  /**
   * The recipient phone number that caused the error, if provided.
   * Null if the phone number is missing.
   */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
};

/**
 * DEPRECATED
 * Use CartAppliedLoyaltyOffer instead. This structure will cause performance issues if used
 */
export type CartItemLevelLoyaltyOffer = CartLoyaltyOffer & {
  __typename?: 'CartItemLevelLoyaltyOffer';
  /**
   * Indicates whether the user has enough rewards to redeem this offer
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  isActive: Scalars['Boolean']['output'];
  /**
   * The cart line item to which the loyalty offer is applied
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  lineItem: CartLineItem;
  /**
   * The loyalty offer applied at the item level
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffer: LoyaltyOffer;
};

/** The possible cart-specific types of pricing effects a Promotion may have at the item level. */
export type CartItemLevelPromotionPricingEffect = AmountOffPromotion | FixedPricePromotion | PercentOffPromotion;

/**
 * BETA: The new Recommendations Service is WIP.
 * Items will return empty and mode will return null until the service has been deployed to the environment & tested
 *
 * Recommendation Data being returned by the Customer Intelligence Engine
 */
export type CartItemRecommendations = {
  __typename?: 'CartItemRecommendations';
  /** Products/Bundles that have been recommended based on lineItems in cart */
  items: Array<RecommendedCartItem>;
  /**
   * The mode by which recommendations should be made to the client when using the Yum Recommendations Service.  To train the ML model, key off this enum to determine if/how recommendations should be presented to the client.
   *
   * PERSONALIZED: UI should display items from the recommendedItems array
   * DEFAULT: UI should display static recommendations from CMS
   * DISABLED: UI should not display any recommendations
   *
   * If this mode is null, this signifies that the recommendations service is not returning data.
   */
  mode?: Maybe<CartRecommendationMode>;
};

/** A representation of an item in the cart */
export type CartLineItem = {
  /** Brand Specific Data added to the line item */
  allMetafields: Array<Metafield>;
  /** The ID of the line item */
  lineItemId: Scalars['UUID']['output'];
  /**
   * Loyalty Offers applied to the line item
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer next in Promotions array instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  /** The name of the product or bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the line item prior to promotions & overrides being applied */
  originalPrice: Money;
  /** The amount the customer owes for a lineItem, fee, or subtotal overrided directly by brands. */
  override?: Maybe<CartLineItemOverride>;
  /** The final price of the line item */
  price: Money;
  /** Promotion requirements using instances of this line item */
  promotionRequiredItems: Array<CartLineItemPromotionRequiredItem>;
  /** Promotions Applied to instances of the line item */
  promotions: Array<CartLineItemPromotion>;
  /** How many of this line item the customer is ordering */
  quantity: Scalars['Int']['output'];
  /** Instructions left by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/**
 * The selectedQuantity of the bundle line item is above the maxAllowedSelections for the bundle choice.
 * Prompt Customer to update the line item to remove some amount of bundles to reach selectedQuantity value.
 */
export type CartLineItemBundleChoiceAboveMaxAllowedSelections = OrderabilityConflict & {
  __typename?: 'CartLineItemBundleChoiceAboveMaxAllowedSelections';
  choice: BundleChoice;
  lineItem: InvalidBundleLineItem;
  maxAllowedSelections: Scalars['NonNegativeInt']['output'];
  message: Scalars['String']['output'];
  selectedQuantity: Scalars['NonNegativeInt']['output'];
};

/**
 * The selectedQuantity of the bundle line item is below the minAllowedSelections for the bundle choice.
 * Prompt Customer to update the line item to add more bundles to reach selectedQuantity value.
 */
export type CartLineItemBundleChoiceBelowMinAllowedSelections = OrderabilityConflict & {
  __typename?: 'CartLineItemBundleChoiceBelowMinAllowedSelections';
  choice: BundleChoice;
  lineItem: InvalidBundleLineItem;
  message: Scalars['String']['output'];
  minAllowedSelections: Scalars['NonNegativeInt']['output'];
  selectedQuantity: Scalars['NonNegativeInt']['output'];
};

/**
 * A line item in the cart contains a line-item level product or bundle that is not on the menu.
 * Notify Customer & remove NonExistent LineItem from Cart.
 */
export type CartLineItemDoesNotExist = OrderabilityConflict & {
  __typename?: 'CartLineItemDoesNotExist';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
};

/**
 * This will be deprecated in favor of CartLineItemBundleChoiceAboveMaxAllowedSelections.
 * See https://yumbrands.atlassian.net/browse/YCOCD-2976 for details.
 */
export type CartLineItemHasDuplicateBundleChoice = OrderabilityConflict & {
  __typename?: 'CartLineItemHasDuplicateBundleChoice';
  /**
   * The duplicate bundle choice causing the conflict
   * @deprecated CartLineItemHasDuplicateBundleChoice type DEPRECATED, please use CartLineItemBundleChoiceAboveMaxAllowedSelections
   */
  choice: BundleChoice;
  /**
   * The invalid bundle line item containing duplicate choices
   * @deprecated CartLineItemHasDuplicateBundleChoice type DEPRECATED, please use CartLineItemBundleChoiceAboveMaxAllowedSelections
   */
  lineItem: InvalidBundleLineItem;
  /**
   * Error message describing the duplicate bundle choice issue
   * @deprecated CartLineItemHasDuplicateBundleChoice type DEPRECATED, please use CartLineItemBundleChoiceAboveMaxAllowedSelections
   */
  message: Scalars['String']['output'];
};

/**
 * Cart Line Item contains a Bundle Choice Variant that has been excluded.
 * Prompt Customer to update the Invalid LineItem by selecting a different variant that is not excluded.
 */
export type CartLineItemHasExcludedBundleChoiceVariant = OrderabilityConflict & {
  __typename?: 'CartLineItemHasExcludedBundleChoiceVariant';
  /** The bundle choice configuration containing the excluded variant */
  choice: BundleChoice;
  /** The external identifier of the variant that has been excluded */
  excludedVariantCode: Scalars['ExternalID']['output'];
  /** Unique identifier of the line item containing the excluded bundle choice variant */
  lineItemId: Scalars['UUID']['output'];
  /** Error Message */
  message: Scalars['String']['output'];
};

/**
 * This will be deprecated in favor of CartLineItemBundleChoiceBelowMinAllowedSelections.
 * See https://yumbrands.atlassian.net/browse/YCOCD-2976 for details.
 */
export type CartLineItemHasMissingBundleChoice = OrderabilityConflict & {
  __typename?: 'CartLineItemHasMissingBundleChoice';
  /**
   * The invalid bundle line item with missing choices
   * @deprecated CartLineItemHasMissingBundleChoice type DEPRECATED, please use CartLineItemBundleChoiceBelowMinAllowedSelections
   */
  lineItem: InvalidBundleLineItem;
  /**
   * Error message describing the missing bundle choice issue
   * @deprecated CartLineItemHasMissingBundleChoice type DEPRECATED, please use CartLineItemBundleChoiceBelowMinAllowedSelections
   */
  message: Scalars['String']['output'];
};

/** Represents a single line item to be added to the cart. */
export type CartLineItemInput = {
  /** Defines the bundle to add to the cart (use only if this line item is a bundle). */
  configuredBundle?: InputMaybe<ConfiguredBundleInput>;
  /** Defines the product to add to the cart (use only if this line item is a product). */
  configuredProduct?: InputMaybe<ConfiguredProductInput>;
  /** Optional metadata fields for this line item (max 5). */
  metafields?: InputMaybe<Array<MetafieldInput>>;
  /** Quantity of this line item to add to the cart. Must be a positive integer. Defaults to 1. */
  quantity?: Scalars['PositiveInt']['input'];
  /** Optional ID linking this line item to a recommendation or promotion. */
  recommendationCode?: InputMaybe<Scalars['ID']['input']>;
  /** Optional special instructions for this line item (e.g., "extra cheese"). */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/**
 * The quantity on the line item is above platform default of 50.
 * Prompt Customer to update the line item so that quantity less or equal 50.
 */
export type CartLineItemInvalidQuantity = OrderabilityConflict & {
  __typename?: 'CartLineItemInvalidQuantity';
  lineItem: CartLineItem;
  maxAllowedQuantity: Scalars['NonNegativeInt']['output'];
  message: Scalars['String']['output'];
};

/** DEPRECATED: CartLineItemNotInStock will not be implemented. Use Blackout conflicts instead. Effective December 2023 */
export type CartLineItemNotInStock = OrderabilityConflict & {
  __typename?: 'CartLineItemNotInStock';
  /**
   * The cart line item that is out of stock
   * @deprecated CartLineItemNotInStock type DEPRECATED. Effective December 2023
   */
  lineItem: CartLineItem;
  /**
   * Error message describing the out-of-stock issue
   * @deprecated CartLineItemNotInStock type DEPRECATED. Effective December 2023
   */
  message: Scalars['String']['output'];
};

/**
 * Cart Reference time is outside the line item bundle or product availability schedule.
 * Prompt Customer to update the Invalid LineItem or choose a requestedTime inside the availability schedule.
 */
export type CartLineItemNotInTimeWindow = OrderabilityConflict & {
  __typename?: 'CartLineItemNotInTimeWindow';
  /**
   * The cart line item that is outside its availability time window
   * @deprecated This field DEPRECATED, please use lineItemId. Effective November 2023
   */
  lineItem: CartLineItem;
  /** Unique identifier of the line item that is outside its availability time window */
  lineItemId: Scalars['UUID']['output'];
  /** Error message describing the time window issue for the line item */
  message: Scalars['String']['output'];
};

export type CartLineItemOverride = {
  __typename?: 'CartLineItemOverride';
  lineItemId: Scalars['UUID']['output'];
  price: Money;
  reason?: Maybe<Scalars['String']['output']>;
};

/**
 * The promotions that apply to the line item.
 *
 * Each CartLineItemPromotion represents an instance of the line item that is affected by a promotion.
 *
 * If a line item has quantity > 1 and more than 1 instance of the line item is affected by a promotion,
 * there would be multiple CartLineItemPromotions in the lineItem.promotions array, each with a different
 * lineItemInstanceId indicating the instance of the line item receiving the promotion.
 */
export type CartLineItemPromotion = {
  __typename?: 'CartLineItemPromotion';
  /**
   * The LoyaltyOffer that was used to apply this instance of the promotion.
   * Will be null if an offer was not used for this instance.
   */
  appliedLoyaltyOffer?: Maybe<CartAppliedLoyaltyOffer>;
  /** The flag option indicates if the promotion is a distributed order-level promotion. */
  isOrderLevel?: Maybe<Scalars['Boolean']['output']>;
  /** The instance of a line item that is being promoted. */
  lineItemInstanceId: Scalars['ID']['output'];
  /** An application of line item promotion on line item */
  lineItemPromotion?: Maybe<LineItemCartPromotion>;
  /**
   * A line item item promotion Effect on line item
   * @deprecated Use in the future lineItemPromotion instead
   */
  promotion: CartAppliedLineItemLevelPromotion;
  /** The amount by which the line item instance was adjusted */
  promotionAmount: Money;
  /** Promotion effect on a price of paticular line item */
  promotionEffect: CartItemLevelPromotionPricingEffect;
  /**
   * Promotion value for paticular line item
   * @deprecated use promotionEffect instead. Effective 3/2023
   */
  promotionValue: CartItemLevelPromotionPricingEffect;
};

/** Line Item Instance used to satisfy an Item Presence Requirement */
export type CartLineItemPromotionRequiredItem = {
  __typename?: 'CartLineItemPromotionRequiredItem';
  lineItemInstanceId: Scalars['ID']['output'];
  lineItemPromotion: LineItemCartPromotion;
};

/**
 * The total quantity of items in the cart, including individual line items, OR bundles, OR product variants, exceeds the configured limits.
 *
 * Customers must adjust their cart to comply with quantity restrictions:
 * - The sum of all cart line items must not exceed the platform default of 200 (Or brand configured default).
 * - The quantity of a single line item must not exceed the platform default of 50 (Or brand configured default)
 * - The quantity of a specific product variant must not exceed its configured limit.
 * - The quantity of a bundle must not exceed its configured limit.
 */
export type CartLineItemsInvalidQuantity = OrderabilityConflict & {
  __typename?: 'CartLineItemsInvalidQuantity';
  /** The cart object */
  cart: Cart;
  /** Specifies the maximum quantity permitted per cart lineItems, variant, or bundle. */
  maxQuantityAllowed?: Maybe<Scalars['PositiveInt']['output']>;
  /** Error message describing the exceeded quantity issue */
  message: Scalars['String']['output'];
  /** Provides details about the bundle exceeding its limit. */
  overLimitBundle?: Maybe<Bundle>;
  /** Provides details about the product variant exceeding its limit. */
  overLimitVariant?: Maybe<ProductVariant>;
  /** Specifies the total quantity of cart lineItems, variants or bundles which exceeds the limit. */
  totalQuantity?: Maybe<Scalars['PositiveInt']['output']>;
};

/**
 * The lineItems array on the cart is empty.
 * Prompt Customer to add items to the Cart.
 */
export type CartLineItemsIsEmpty = OrderabilityConflict & {
  __typename?: 'CartLineItemsIsEmpty';
  cart: Cart;
  message: Scalars['String']['output'];
};

/**
 * DEPRECATED
 * Use CartAppliedLoyaltyOffer instead. This structure will cause performance issues if used
 */
export type CartLoyaltyOffer = {
  /**
   * Indicates whether the user has enough rewards to redeem this offer
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  isActive: Scalars['Boolean']['output'];
  /**
   * The loyalty offer applied to the cart
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffer: LoyaltyOffer;
};

/** Missing Modifier requirement for promotion */
export type CartMissingModifierRequirement = {
  __typename?: 'CartMissingModifierRequirement';
  /**
   * The remaining weight required to meet the promotion's modifier requirement.
   * Any combination of missing modifiers that sum up to this weight will be considered valid.
   */
  missingModifierWeight: Scalars['PositiveFloat']['output'];
  /**
   * A list of available modifiers that can be added to meet the missing weight requirement.
   * The total weight of the selected modifiers must equal or exceed the required weight.
   */
  modifiers: Array<CartModifier>;
  /** Slot code */
  slotCode: Scalars['String']['output'];
};

/**
 * Details about missing modifiers required to satisfy promotion requirements.
 * Includes the line item ID, product variant identifiers, and a list of missing modifier details.
 */
export type CartMissingModifiersOnItem = {
  __typename?: 'CartMissingModifiersOnItem';
  /** The ID of the line item associated with the missing modifiers. */
  lineItemId: Scalars['ID']['output'];
  /** A list of modifier requirements that are missing for this line item. */
  missingModifiers: Array<CartMissingModifierRequirement>;
  /** The product code of the item. */
  productCode: Scalars['ExternalID']['output'];
  /** The variant code of the item. */
  variantCode: Scalars['ExternalID']['output'];
};

/** Cart representation of slot modifier */
export type CartModifier = {
  __typename?: 'CartModifier';
  /** Modifier Code */
  modifierCode: Scalars['ExternalID']['output'];
  /** Name of the modifier */
  name?: Maybe<Scalars['String']['output']>;
};

/**
 * A line item in the cart contains a product or bundle that contains a modifier that is not on the menu.
 * Prompt Customer to update the NonExistent LineItem.
 */
export type CartModifierDoesNotExist = OrderabilityConflict & {
  __typename?: 'CartModifierDoesNotExist';
  message: Scalars['String']['output'];
  modifierCode: Scalars['ExternalID']['output'];
};

/**
 * Cart Reference time is outside the line item selected modifier availability schedule.
 * Prompt Customer to update the Invalid LineItem or choose a requestedTime inside the availability schedule.
 */
export type CartModifierNotInTimeWindow = OrderabilityConflict & {
  __typename?: 'CartModifierNotInTimeWindow';
  /**
   * The cart line item containing the modifier outside its time window
   * @deprecated This field DEPRECATED, please use lineItemId. Effective November 2023
   */
  lineItem: CartLineItem;
  /** Unique identifier of the line item containing the modifier outside its time window */
  lineItemId: Scalars['UUID']['output'];
  /** Error message describing the time window issue for the modifier */
  message: Scalars['String']['output'];
  /** The unique identifier of the modifier that is outside its availability time window */
  modifierCode: Scalars['ExternalID']['output'];
};

/** A condition that requires selecting at least one modifier from a predefined list within a specific slot to get a promotion. */
export type CartModifierPromotionRequirement = {
  __typename?: 'CartModifierPromotionRequirement';
  /**
   * A list of modifiers that the user can choose from.
   * At least one of these must be selected to meet the promotion requirement.
   */
  modifiers: Array<CartModifier>;
  /** Slot Code */
  slotCode: Scalars['String']['output'];
  /** The minimum total weight required from the selected modifiers. */
  weight: Scalars['PositiveFloat']['output'];
};

/**
 * A line item in the cart contains a product or bundle that contains a modifier weight that is not on the menu.
 * Prompt Customer to update the NonExistent LineItem.
 */
export type CartModifierWeightDoesNotExist = OrderabilityConflict & {
  __typename?: 'CartModifierWeightDoesNotExist';
  message: Scalars['String']['output'];
  modifierWeightCode: Scalars['ExternalID']['output'];
};

export type CartMutationConflictError = Error & {
  __typename?: 'CartMutationConflictError';
  cart: UnorderableCart;
  message: Scalars['String']['output'];
};

/**
 * Cart Reference Time is outside Store Occasion Hours. referenceTime = requestedTime || now() + serviceTime
 * Prompt Customer to Update Requested Time or Relocalize to an Open Store
 */
export type CartNotInTimeWindow = OrderabilityConflict & {
  __typename?: 'CartNotInTimeWindow';
  message: Scalars['String']['output'];
};

export type CartNotLocalizedError = Error & {
  __typename?: 'CartNotLocalizedError';
  cart: Cart;
  message: Scalars['String']['output'];
};

/**
 * Cart is localized to a non-Delivery Occasion but Delivery Address was provided.
 * Prompt Customer to remove their delivery address or localize to DELIVERY occasion.
 */
export type CartOccasionNotCompatibleWithDeliveryAddress = OrderabilityConflict & {
  __typename?: 'CartOccasionNotCompatibleWithDeliveryAddress';
  cart: Cart;
  message: Scalars['String']['output'];
};

/**
 * A line item contains the product variant or bundle choice product variant has an optionValue that is out of stock.
 * Prompt Customer to remove the InvalidProduct / InvalidBundle LineItem.
 */
export type CartOptionValueBlackout = OrderabilityConflict & {
  __typename?: 'CartOptionValueBlackout';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  optionValueCode: Scalars['ExternalID']['output'];
  reason: MenuItemBlackoutReason;
  variant: ProductVariant;
};

/**
 * The occasion is no longer supported by the store.
 * Prompt Customer to Relocalize to New STORE or OCCASION.
 */
export type CartOrderInvalidOccasion = OrderabilityConflict & {
  __typename?: 'CartOrderInvalidOccasion';
  message: Scalars['String']['output'];
  occasion: DiningOccasion;
};

/**
 * DEPRECATED
 * Use CartAppliedLoyaltyOffer instead. This structure will cause performance issues if used
 */
export type CartOrderLevelLoyaltyOffer = CartLoyaltyOffer & {
  __typename?: 'CartOrderLevelLoyaltyOffer';
  /**
   * Indicates whether the user has enough rewards to redeem this offer
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  isActive: Scalars['Boolean']['output'];
  /**
   * The loyalty offer applied at the order level
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffer: LoyaltyOffer;
};

/** The possible cart-specific types of pricing effects a Promotion may have at the order level. */
export type CartOrderLevelPromotionPricingEffect = AmountOffPromotion | PercentOffPromotion;

export type CartOrderRecipient = {
  __typename?: 'CartOrderRecipient';
  address?: Maybe<CartDeliveryAddress>;
  email?: Maybe<Scalars['EmailAddress']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
};

export type CartOrderRecipientInput = {
  email?: InputMaybe<Scalars['EmailAddress']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
};

/**
 * The recipient on the cart has not been updated by the customer (default value is null).
 * Prompt Customer to add their contact info to the Cart.
 */
export type CartOrderRecipientIsNull = OrderabilityConflict & {
  __typename?: 'CartOrderRecipientIsNull';
  cart: Cart;
  message: Scalars['String']['output'];
  missingFields: Array<CartRecipientMissingField>;
};

/**
 * Time is outside the future order window.
 * Prompt Customer to Update Requested Time or Relocalize to another store.
 */
export type CartOrderTimeInvalid = OrderabilityConflict & {
  __typename?: 'CartOrderTimeInvalid';
  cart: Cart;
  invalidTimeReason: CartOrderTimeInvalidReason;
  /** The maxFutureOrderTime will be returned when the requested time is above max future order time. */
  maxFutureOrderTime?: Maybe<Scalars['DateTime']['output']>;
  message: Scalars['String']['output'];
  /** The minFutureOrderTime will be returned when the requested time is before min future order time. */
  minFutureOrderTime?: Maybe<Scalars['DateTime']['output']>;
};

/** Specifies the reason why a cart order time is invalid. */
export enum CartOrderTimeInvalidReason {
  /** Requested time is before the occasion minimum future order time. */
  ReferenceTimeBeforeOccasionMinFutureOrderTime = 'REFERENCE_TIME_BEFORE_OCCASION_MIN_FUTURE_ORDER_TIME',
  /** Requested time exceeds the maximum allowed future order time. */
  RequestedTimeAfterMaxFutureOrderTime = 'REQUESTED_TIME_AFTER_MAX_FUTURE_ORDER_TIME',
  /** Requested time exceeds the occasion maximum future order time. */
  RequestedTimeAfterOccasionMaxFutureOrderTime = 'REQUESTED_TIME_AFTER_OCCASION_MAX_FUTURE_ORDER_TIME',
  /** Requested time is before the minimum allowed future order time. */
  RequestedTimeBeforeMinFutureOrderTime = 'REQUESTED_TIME_BEFORE_MIN_FUTURE_ORDER_TIME',
  /** Store does not accept any future orders. */
  StoreDoesNotAcceptFutureOrder = 'STORE_DOES_NOT_ACCEPT_FUTURE_ORDER'
}

export type CartOverride = CartFeeOverride | CartLineItemOverride | CartSubtotalOverride;

export type CartPaymentMethod = {
  __typename?: 'CartPaymentMethod';
  amount: Money;
  cartPaymentId: Scalars['UUID']['output'];
  paymentToken?: Maybe<Scalars['String']['output']>;
  type: OrderPaymentMethodType;
};

/**
 * Error returned if both AMOUNT and PERCENT OF TOTAL are in included in the
 * CartPaymentMethodInput.  Both are optional, but only one can be specified at a time.
 */
export type CartPaymentMethodExclusiveArgumentsError = Error & {
  __typename?: 'CartPaymentMethodExclusiveArgumentsError';
  message: Scalars['String']['output'];
};

/**
 * Token is required for CARD payments and must be null for cash payments.
 * The amounts charged to the currency should equal the cart total; percents should add to 100.
 * If neither amount or percent are specified, Cart will split the balance of the total
 */
export type CartPaymentMethodInput = {
  /** The amount to charge on the payment method, in minor units of the currency of the Cart */
  amount?: InputMaybe<Scalars['NonNegativeInt']['input']>;
  /** PaymentToken is required for CARD */
  paymentToken?: InputMaybe<Scalars['String']['input']>;
  /** The amount to charge on the payment method, in percent of Cart Total.  Must be less than or equal to 100 */
  percentOfTotal?: InputMaybe<Scalars['NonNegativeInt']['input']>;
  type: OrderPaymentMethodType;
};

/**
 * This error will be returned if a Cart Payment requires the amount to be restricted,
 * but the Payment Amount has not been specified when adding the payment to the cart.
 */
export type CartPaymentMethodRequiresAmountError = Error & {
  __typename?: 'CartPaymentMethodRequiresAmountError';
  /** An error message explaining why the payment amount is required */
  message: Scalars['String']['output'];
  /** The payment token associated with the restricted amount requirement */
  paymentToken: Scalars['String']['output'];
  /** The specific amount that must be used for this payment method */
  restrictedAmount: Money;
};

/**
 * Card payments require a payment token.
 * Cash & Card payments are not allowed to have payment tokens.
 */
export type CartPaymentMethodTokenError = Error & {
  __typename?: 'CartPaymentMethodTokenError';
  /** Additional information about the error */
  message: Scalars['String']['output'];
  /** Cash or Card on Delivery payments that include a disallowed token */
  paymentsContainingDisallowedTokens: Array<InvalidPaymentMethodDetails>;
  /** Card payments that did not include a required token */
  paymentsMissingTokens: Array<InvalidPaymentMethodDetails>;
};

/**
 * A Payment whose amount is restricted has been added to the cart, but the payment
 * amount has since changed.
 */
export type CartPaymentTokenDoesNotMatchRestrictedAmount = OrderabilityConflict & {
  __typename?: 'CartPaymentTokenDoesNotMatchRestrictedAmount';
  /** An error message explaining why the payment amount cannot be modified */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethod: CartPaymentMethod;
  /** The original restricted amount that was set for this payment token */
  restrictedAmount: Money;
};

/**
 * Single use payment tokens usually expire within a short timeframe.
 * If an order isn't placed shortly after a token is generated, it may expire, and the order will fail.
 * If this conflict occurs, remove the token from the cart and have the customer begin a new
 * payment session when they are ready to check out.
 */
export type CartPaymentTokenExpired = OrderabilityConflict & {
  __typename?: 'CartPaymentTokenExpired';
  /** The expired payments */
  expiredPayments: Array<CartPaymentMethod>;
  /** Error Message */
  message: Scalars['String']['output'];
};

/**
 * Payments have not been added to the Cart, but Cart Total is greater than 0.
 * This is only a warning since SubmitOrder still accepts payment inputs.
 */
export type CartPaymentsNotProvided = CartWarning & {
  __typename?: 'CartPaymentsNotProvided';
  /** An error message stating that Cart Payments aren't provided */
  message: Scalars['String']['output'];
};

/**
 * The sum of the Cart Payments does not match cart total.
 * Prompt customer to adjust the amount of the payments (might need a new payment token)
 */
export type CartPaymentsTotalMismatch = OrderabilityConflict & {
  __typename?: 'CartPaymentsTotalMismatch';
  /** The Cart total */
  cartTotal: Money;
  /** Error Message */
  message: Scalars['String']['output'];
  /** The sum of the payments */
  sumOfPayments: Money;
};

/**
 * A product in the cart is currently unavailable or is out of stock temporarily.
 * Prompt Customer to remove or replace the unavailable product.
 */
export type CartProductBlackout = OrderabilityConflict & {
  __typename?: 'CartProductBlackout';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  product: Product;
  reason: MenuItemBlackoutReason;
};

/**
 * A line item in the cart contains a product or bundle that contains a modifier that is out of stock.
 * Prompt Customer to remove the InvalidProduct / InvalidBundle LineItem.
 */
export type CartProductModifierBlackout = OrderabilityConflict & {
  __typename?: 'CartProductModifierBlackout';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  modifierCode: Scalars['ExternalID']['output'];
  reason: MenuItemBlackoutReason;
};

/**
 * A line item in the cart contains a product or bundle that contains a slot that is not on the menu.
 * Prompt Customer to update the NonExistent LineItem.
 */
export type CartProductSlotDoesNotExist = OrderabilityConflict & {
  __typename?: 'CartProductSlotDoesNotExist';
  message: Scalars['String']['output'];
  slotCode: Scalars['ExternalID']['output'];
};

/**
 * The sum of modifier weight values for a variant is above the Menu maxAllowedModifierWeight value.
 * Prompt Customer to update the line item to remove modifiers from the variant.
 */
export type CartProductVariantAboveMaxModifierWeight = OrderabilityConflict & {
  __typename?: 'CartProductVariantAboveMaxModifierWeight';
  lineItem: CartLineItem;
  maxAllowedModifierWeight: Scalars['NonNegativeInt']['output'];
  message: Scalars['String']['output'];
  totalSlotsModifierWeight: Scalars['NonNegativeInt']['output'];
};

/**
 * The product variant is marked as bundle-only and cannot be ordered individually.
 * Prompt the customer to remove the variant or add it as part of a valid bundle.
 */
export type CartProductVariantAvailableInBundleOnly = OrderabilityConflict & {
  __typename?: 'CartProductVariantAvailableInBundleOnly';
  /** The line item containing the bundle-only variant */
  lineItemId: Scalars['UUID']['output'];
  /** A human-readable description of the conflict */
  message: Scalars['String']['output'];
  /** The variant that is restricted to bundle use only */
  variant: ProductVariant;
};

/**
 * A line item contains the product variant or bundle choice product variant that is out of stock.
 * Prompt Customer to remove the InvalidProduct LineItem.
 */
export type CartProductVariantBlackout = OrderabilityConflict & {
  __typename?: 'CartProductVariantBlackout';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  reason: MenuItemBlackoutReason;
  variant: ProductVariant;
};

/**
 * A line item in the cart contains a product variant that is not on the menu.
 * Prompt Customer to update the NonExistent LineItem.
 */
export type CartProductVariantDoesNotExist = OrderabilityConflict & {
  __typename?: 'CartProductVariantDoesNotExist';
  message: Scalars['String']['output'];
  variantCode: Scalars['ExternalID']['output'];
};

/**
 * Cart Reference time is outside the line item product variant availability schedule.
 * Prompt Customer to update the Invalid LineItem or choose a requestedTime inside the availability schedule.
 */
export type CartProductVariantNotInTimeWindow = OrderabilityConflict & {
  __typename?: 'CartProductVariantNotInTimeWindow';
  lineItemId: Scalars['UUID']['output'];
  message: Scalars['String']['output'];
  variant: ProductVariant;
};

/** The item required or excluded in order for a promotion to be satisfied in the Cart */
export type CartPromotedItem = CartPromotedItemBundle | CartPromotedItemProduct | CartPromotedItemProductVariant | CartPromotedItemTag;

/** A promoted item bundle. */
export type CartPromotedItemBundle = {
  __typename?: 'CartPromotedItemBundle';
  /** The unique external bundle code. */
  bundleCode: Scalars['ExternalID']['output'];
};

/** A promoted item product. */
export type CartPromotedItemProduct = {
  __typename?: 'CartPromotedItemProduct';
  /** The modifier requirements */
  modifierRequirements: Array<CartModifierPromotionRequirement>;
  /** The unique external product code. */
  productCode: Scalars['ExternalID']['output'];
  /** The slot requirements */
  slotRequirements: Array<CartSlotPromotionRequirement>;
};

/** A promoted item product with a variant code. */
export type CartPromotedItemProductVariant = {
  __typename?: 'CartPromotedItemProductVariant';
  /** The modifier requirements */
  modifierRequirements: Array<CartModifierPromotionRequirement>;
  /** The unique external product code. */
  productCode: Scalars['ExternalID']['output'];
  /** The variant code. */
  productVariantCode: Scalars['ExternalID']['output'];
  /** The slot requirements */
  slotRequirements: Array<CartSlotPromotionRequirement>;
};

/** A promoted item tag. */
export type CartPromotedItemTag = {
  __typename?: 'CartPromotedItemTag';
  /** The promo tag to be targetted. */
  promoTag: Scalars['String']['output'];
};

/**
 * An application of a Promotion in the cart.
 * If a Promotion is applied multiple times in the same cart, there will be
 * multiple CartPromotions in the cart.promotions array, each having a unique
 * cartPromotionId.
 */
export type CartPromotion = {
  __typename?: 'CartPromotion';
  /**
   * The Applied Loyalty Offer that was used to apply this instance of the promotion.
   * Will be null if an offer was not used for this instance.
   */
  appliedLoyaltyOffer?: Maybe<CartAppliedLoyaltyOffer>;
  /** The promotion instance identifier */
  cartPromotionId: Scalars['ID']['output'];
  /**
   * The Redemption Code that was used to apply this instance of the promotion.
   * Will be null if a redemption code was not used for this instance.
   */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Promotion description */
  description?: Maybe<Scalars['String']['output']>;
  /** The promotion's effects */
  effects: Array<CartAppliedPromotionEffect>;
  /**
   * DEPRECATED
   * The LoyaltyOffer that was used to apply this instance of the promotion.
   * Will be null if an offer was not used for this instance.
   * @deprecated use appliedLoyaltyOffer instead. Effective May 2024
   */
  loyaltyOffer?: Maybe<CartLoyaltyOffer>;
  /** Promotion name */
  name: Scalars['String']['output'];
  /** Promotion entity that represents a discount strategy with a set of restriction criteria (requirements) and effects */
  promotion?: Maybe<Promotion>;
  /** The total amount of promotion adjustments for this promotion instance */
  promotionAmount: Money;
  /** Line Item Instance items used to to fulfill the promotion requirements */
  requiredItems: Array<CartPromotionRequiredItem>;
  /** Promotion serialized code group */
  serializedCodeGroup?: Maybe<PromotionSerializedCodeGroup>;
};

/**
 * Line Item Instance used to to fulfill the requirements.
 * This type is being used only by CartPromotion and to avoid
 * nesting/repeating the same data in a type it contains only ids.
 */
export type CartPromotionRequiredItem = {
  __typename?: 'CartPromotionRequiredItem';
  lineItemId: Scalars['ID']['output'];
  lineItemInstanceId: Scalars['ID']['output'];
};

/** Fields required on Cart Recipient that trigger the CartOrderRecipientIsNull conflict */
export enum CartRecipientMissingField {
  Email = 'EMAIL',
  FirstName = 'FIRST_NAME',
  LastName = 'LAST_NAME',
  Phone = 'PHONE'
}

/**
 * Defines the modes for displaying recommendations to the user within the application.
 * This enum is used to control recommendation behavior dynamically, allowing for flexibility in testing, personalization, and content display settings.
 */
export enum CartRecommendationMode {
  /** (CONTROL) Default Product recommendations (static) values */
  Default = 'DEFAULT',
  /** (HOLD) Explicitly choose not to have any product recommendation and not display any recommendation */
  Disabled = 'DISABLED',
  /** (TEST) Personalized Product recommendations provided by the Trained Recommendation Model */
  Personalized = 'PERSONALIZED',
  /** (RANDOM) Product recommendation provided by random selection */
  Randomized = 'RANDOMIZED'
}

/**
 * The sum of modifier weight values for a slot is above the Menu Slot maxModifierWeight value.
 * Prompt Customer to update the line item to remove modifiers from the slot.
 */
export type CartSelectedModifierSlotAboveMaxModifierWeight = OrderabilityConflict & {
  __typename?: 'CartSelectedModifierSlotAboveMaxModifierWeight';
  lineItem: CartLineItem;
  maxModifierWeight: Scalars['NonNegativeInt']['output'];
  message: Scalars['String']['output'];
  slotCode: Scalars['ExternalID']['output'];
  totalModifierWeight: Scalars['NonNegativeInt']['output'];
};

/**
 * The sum of modifier weight values for a slot is below the Menu Slot minModifierWeight value.
 * Prompt Customer to update the line item to add modifiers to the slot.
 */
export type CartSelectedModifierSlotBelowMinModifierWeight = OrderabilityConflict & {
  __typename?: 'CartSelectedModifierSlotBelowMinModifierWeight';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  minModifierWeight: Scalars['NonNegativeInt']['output'];
  slotCode: Scalars['ExternalID']['output'];
  totalModifierWeight: Scalars['NonNegativeInt']['output'];
};

/**
 * A selected modifier weight for a product variant is excluded from that variant.
 * Prompt Customer to adjust or replace the incompatible modifier.
 */
export type CartSelectedModifierWeightIsExcludedFromVariant = OrderabilityConflict & {
  __typename?: 'CartSelectedModifierWeightIsExcludedFromVariant';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  modifierWeightCode: Scalars['ExternalID']['output'];
  variant: ProductVariant;
};

/**
 * The selectedQuantity of modifiers for a slot is above the maxAllowedSelections.
 * Prompt Customer to update the line item to remove modifiers from the slot.
 */
export type CartSelectedModifiersAboveMaxAllowedSelections = OrderabilityConflict & {
  __typename?: 'CartSelectedModifiersAboveMaxAllowedSelections';
  /** The identifier for the cart line item that has the conflict */
  lineItemId: Scalars['UUID']['output'];
  /** The maximum number of modifier selections allowed for the variant slot. */
  maxAllowedSelections: Scalars['PositiveInt']['output'];
  /** An error message describing the below selections issue */
  message: Scalars['String']['output'];
  /** The number of modifiers that have been selected */
  selectedQuantity: Scalars['PositiveInt']['output'];
  /** The identifier for the slot where the conflict occurs */
  slotCode: Scalars['ExternalID']['output'];
};

/**
 * The selectedQuantity of modifiers for a slot is below the minAllowedSelections.
 * Prompt Customer to update the line item to add modifiers to the slot.
 */
export type CartSelectedModifiersBelowMinAllowedSelections = OrderabilityConflict & {
  __typename?: 'CartSelectedModifiersBelowMinAllowedSelections';
  /** The identifier for the cart line item that has the conflict */
  lineItemId: Scalars['UUID']['output'];
  /** An error message describing the below selections issue */
  message: Scalars['String']['output'];
  /** The minimum number of modifier selections allowed for the variant slot. */
  minAllowedSelections: Scalars['NonNegativeInt']['output'];
  /** The number of modifiers that have been selected */
  selectedQuantity: Scalars['NonNegativeInt']['output'];
  /** The identifier for the slot where the conflict occurs */
  slotCode: Scalars['ExternalID']['output'];
};

/**
 * The selected slot contains 2 or more configurations for one of the modifiers.
 * Prompt Customer to update the line item's slot to have exactly 1 configuration per selected slot modifier.
 */
export type CartSelectedSlotHasDuplicateModifiers = OrderabilityConflict & {
  __typename?: 'CartSelectedSlotHasDuplicateModifiers';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
};

/** A condition that enforces the selection of modifiers from a specific slot to get a promotion. */
export type CartSlotPromotionRequirement = {
  __typename?: 'CartSlotPromotionRequirement';
  /** The identifier for the slot from which selected modifiers must come to meet the requirement. */
  slotCode: Scalars['String']['output'];
  /** The minimum total weight required from the selected modifiers. */
  weight: Scalars['PositiveFloat']['output'];
};

export type CartSubtotalOverride = {
  __typename?: 'CartSubtotalOverride';
  reason?: Maybe<Scalars['String']['output']>;
  subtotal: Money;
};

/** A tax item applied to the cart. */
export type CartTax = {
  __typename?: 'CartTax';
  /** The amount of this tax. */
  amount: Money;
  /**
   * DEPRECATED: Use CartTax.inclusiveTaxAmount instead
   * Amount of tax included in the item price.
   * @deprecated Use CartTax.inclusiveTaxAmount instead (NonNegativeInt replaced with Money type)
   */
  inclusiveAmount: Scalars['NonNegativeInt']['output'];
  /** Amount of tax included in the item price. */
  inclusiveTaxAmount: Money;
  /** The name of the tax. */
  name: Scalars['String']['output'];
};

/** DEPRECATED. This conflict is no longer being returned; please remove it from your queries ASAP. Use CartTipExceedsMaximum instead */
export type CartTipAboveCartTotal = OrderabilityConflict & {
  __typename?: 'CartTipAboveCartTotal';
  /**
   * The cart containing the excessive tip, total, etc.
   * @deprecated CartTipAboveCartTotal type DEPRECATED, please use CartTipExceedsMaximum. Effective February 2024
   */
  cart: Cart;
  /**
   * Error message describing the issue with the tip exceeding the cart total
   * @deprecated CartTipAboveCartTotal type DEPRECATED, please use CartTipExceedsMaximum. Effective February 2024
   */
  message: Scalars['String']['output'];
};

/**
 * The tip amount in the cart exceeds the maximum limit set by the StoreOccasion.maxTip field.
 * Prompt the customer to adjust the tip amount to adhere to the maximum allowed limit set for the specific store occasion.
 */
export type CartTipExceedsMaximum = OrderabilityConflict & {
  __typename?: 'CartTipExceedsMaximum';
  maximum: TipRestriction;
  message: Scalars['String']['output'];
  tip: Money;
};

/**
 * The Occasion allowTip flag is set to FALSE.
 * Prompt Customer to change to an occasion that supports tip or set tip value to 0.
 */
export type CartTipIsNotApplicableToOccasion = OrderabilityConflict & {
  __typename?: 'CartTipIsNotApplicableToOccasion';
  cart: Cart;
  message: Scalars['String']['output'];
};

/**
 * The Cart's subtotal is below occasion maxOrder settings.
 * Prompt Customer to ADD ITEMS to the cart.
 */
export type CartTotalBelowMinimum = OrderabilityConflict & {
  __typename?: 'CartTotalBelowMinimum';
  message: Scalars['String']['output'];
  minimum: Money;
  total: Money;
};

/**
 * The Cart's subtotal is above org or occasion maxOrder settings.
 * Prompt Customer to REMOVE ITEMS from the cart
 */
export type CartTotalExceedsMaximum = OrderabilityConflict & {
  __typename?: 'CartTotalExceedsMaximum';
  maximum: Money;
  message: Scalars['String']['output'];
  total: Money;
};

/** This error occurs when the cart is unable to retrieve the metadata associated with a payment token. */
export type CartUnableToFetchPaymentTokenMetadata = OrderabilityConflict & {
  __typename?: 'CartUnableToFetchPaymentTokenMetadata';
  /** An error message explaining why the payment token metadata could not be fetched */
  message: Scalars['String']['output'];
  /** The payment method for which metadata fetching failed */
  paymentMethod: CartPaymentMethod;
};

/**
 * The variant has a modifiable value of False but the selectedModifiers do not match the default modifiers.
 * Update the selectedModifiers to match the variant's defaultModifiers.
 */
export type CartUnmodifiableVariantWasModified = OrderabilityConflict & {
  __typename?: 'CartUnmodifiableVariantWasModified';
  lineItem: CartLineItem;
  message: Scalars['String']['output'];
  variant: ProductVariant;
};

/**
 * DEPRECATED - THIS IS NO LONGER BEING RETURNED
 * Unredeemable Loyalty Offers will be moved to the Warnings Array instead of the LoyaltyOffers Array
 * A loyalty offer that was added to the cart but is not longer redeemable by the customer
 */
export type CartUnredeemableLoyaltyOffer = CartLoyaltyOffer & {
  __typename?: 'CartUnredeemableLoyaltyOffer';
  /**
   * Indicates whether the user has enough rewards to redeem this offer
   * @deprecated CartUnredeemableLoyaltyOffer type DEPRECATED, It will be moved to the new WARNINGS array
   */
  isActive: Scalars['Boolean']['output'];
  /**
   * The loyalty offer that is no longer redeemable
   * @deprecated CartUnredeemableLoyaltyOffer type DEPRECATED, It will be moved to the new WARNINGS array
   */
  loyaltyOffer: LoyaltyOffer;
  /**
   * Identifier for the unredeemable loyalty offer
   * @deprecated CartUnredeemableLoyaltyOffer type DEPRECATED, It will be moved to the new WARNINGS array
   */
  loyaltyOfferId: Scalars['ExternalID']['output'];
};

/**
 * Cart warnings do not prevent orders from being placed on a cart, but the customer might
 * need to be aware of potential issues prior to placing their order.
 */
export type CartWarning = {
  message: Scalars['String']['output'];
};

/** A category defined at a menu. */
export type Category = HasMetafields & {
  __typename?: 'Category';
  /** Brand-provided keywords used to denote this category as part of some classification of categories. */
  brandTags: Array<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the category. Must be unique to the menu. */
  categoryCode: Scalars['ExternalID']['output'];
  /** The customer-facing description of the category. */
  description?: Maybe<Scalars['String']['output']>;
  /** All images associated with the category. */
  images: Array<Image>;
  /** The list of items within the category. */
  items: CategoryItemConnection;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The customer-facing display name of the category. */
  name?: Maybe<Scalars['String']['output']>;
  /** The primary image of the category. */
  primaryImage?: Maybe<Image>;
  /** The subcategories of the category. */
  subcategories: Array<Subcategory>;
  /** The visibility schedule for the category. */
  visibility: ItemVisibility;
};


/** A category defined at a menu. */
export type CategoryItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  blackouts?: InputMaybe<CategoryItemsBlackoutInput>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
};


/** A category defined at a menu. */
export type CategoryMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A category defined at a menu. */
export type CategoryMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** The connection type for Category. */
export type CategoryConnection = {
  __typename?: 'CategoryConnection';
  /** A list of edges. */
  edges: Array<CategoryEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type CategoryEdge = {
  __typename?: 'CategoryEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<Category>;
};

export type CategoryItem = BundleCategoryItem | ProductCategoryItem | VariantCategoryItem;

/** The connection type for CategoryItem. */
export type CategoryItemConnection = {
  __typename?: 'CategoryItemConnection';
  /** A list of edges. */
  edges: Array<CategoryItemEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type CategoryItemEdge = {
  __typename?: 'CategoryItemEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<CategoryItem>;
};

/** The set of possible blackouts across a 'CategoryItem' to filter for. */
export type CategoryItemsBlackoutInput = {
  /** Return items where 'Bundle.blackout' is the following. */
  bundleBlackout: Scalars['Boolean']['input'];
  /**
   * Return items where 'Bundle.requiredChoiceBlackout' is the following. The following 'productVariantProductBlackout', 'productVariantRequiredOptionValueBlackout',
   * and 'productVariantDefaultModifierBlackout' fields will be used as argument parameters to 'Bundle.requiredChoiceBlackout'.
   */
  bundleRequiredChoiceBlackout: Scalars['Boolean']['input'];
  /** Return items where 'Product.allVariantsBlackout' is the following. */
  productAllVariantsBlackout: Scalars['Boolean']['input'];
  /** Return items where 'Product.blackout' is the following. */
  productBlackout: Scalars['Boolean']['input'];
  /** Return items where 'ProductVariant.blackout' is the following. */
  productVariantBlackout: Scalars['Boolean']['input'];
  /** Return items where 'ProductVariant.defaultModifierBlackout' is the following. */
  productVariantDefaultModifierBlackout: Scalars['Boolean']['input'];
  /** Return items where 'ProductVariant.productBlackout' is the following. */
  productVariantProductBlackout: Scalars['Boolean']['input'];
  /** Return items where 'ProductVariant.requiredOptionValueBlackout' is the following. */
  productVariantRequiredOptionValueBlackout: Scalars['Boolean']['input'];
};

/** Configuration for a choice's pricing. */
export type ChoicePricingConfiguration = {
  __typename?: 'ChoicePricingConfiguration';
  /** The choice. */
  choice: BundleChoice;
  /** The choice pricing mode. */
  pricingMode: ChoicePricingMode;
};

/** The pricing mode for a choice pricing configuration. */
export enum ChoicePricingMode {
  /** choice variant upcharge + modifier prices. */
  ChoiceUpcharge = 'CHOICE_UPCHARGE',
  /** choice variant menu price + modifier prices. */
  VariantMenuPrice = 'VARIANT_MENU_PRICE'
}

/** The ChoiceVariant represents a variant made up of one or more variant options. */
export type ChoiceVariant = {
  __typename?: 'ChoiceVariant';
  /** The base price of the choice variant. */
  upcharge: Money;
  /** The product variant that is part of this choice */
  variant: ProductVariant;
};

/** Input used to claim all loyalty offers for a customer (STOREFRONT) */
export type ClaimAllLoyaltyOffersInput = {
  /** Only claim offers that match the given categories */
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
};

/** Response returned after attempting to claim a loyalty offer */
export type ClaimAllLoyaltyOffersResponse = ClaimAllLoyaltyOffersSuccess | LoyaltyProfileNotFoundError;

/** Indicates that a loyalty offer was successfully claimed */
export type ClaimAllLoyaltyOffersSuccess = {
  __typename?: 'ClaimAllLoyaltyOffersSuccess';
  /** Instances of the Loyalty Offer claimed and now issued to this customer */
  customerLoyaltyOfferIds: Array<Scalars['ExternalID']['output']>;
  /** Represents an array of errors that occurred while claiming a loyalty offer */
  errors: Array<CouldNotClaimLoyaltyOfferError>;
};

export type ClaimCartInput = {
  /** The id needed to be able to claim the cart for a different customer */
  claimId: Scalars['UUID']['input'];
};

export type ClaimCartResponse = ClaimCartSuccess | SurrenderedCartNotFoundError;

export type ClaimCartSuccess = {
  __typename?: 'ClaimCartSuccess';
  cart: Cart;
};

/** Input used to claim a loyalty offer */
export type ClaimLoyaltyOfferInput = {
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['input'];
};

/** Response returned after attempting to claim a loyalty offer */
export type ClaimLoyaltyOfferResponse = ClaimLoyaltyOfferSuccess | CouldNotClaimLoyaltyOfferError | LoyaltyProfileNotFoundError;

/** Indicates that a loyalty offer was successfully claimed */
export type ClaimLoyaltyOfferSuccess = {
  __typename?: 'ClaimLoyaltyOfferSuccess';
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['output'];
};

/** Represents results of extensions being ran, if any */
export type ClientExtensionResultsInput = {
  /** Wether appid extension was successfully used for assertion */
  appid?: InputMaybe<Scalars['Boolean']['input']>;
  /** Result of client (user agent) extension processing */
  credProps?: InputMaybe<CredentialPropertiesInput>;
  /** Hmac create secret */
  hmacCreateSecret?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A selected bundle configuration */
export type ConfiguredBundle = {
  __typename?: 'ConfiguredBundle';
  /** The associated Bundle */
  bundle: Bundle;
  /** The configured bundle choices */
  configuredChoices: Array<ConfiguredBundleChoice>;
};

/** The Configuration for the BundleChoice that the Customer has selected */
export type ConfiguredBundleChoice = {
  __typename?: 'ConfiguredBundleChoice';
  /**
   * The upcharge attributable to the choice variant only
   * (choice upcharge or variant price, excluding modifiers)
   */
  basePrice?: Maybe<Money>;
  /** The bundle choice for this configuration */
  choice: BundleChoice;
  /** The selections the customer has chosen for the bundle choice product */
  configuredProduct: ConfiguredProduct;
  /**
   * For Deal-Based Pricing Modes: how much the Upcharge was reduced.
   * For SINGLE SELECTION deals, discount amount is applied to a selectedQuantity of 1.
   * This will be null for bundles with FIXED pricing mode
   */
  discountAmount?: Maybe<Money>;
  /** How many of this choice configuration the customer is ordering. */
  selectedQuantity: Scalars['PositiveInt']['output'];
  /** Preparation instructions filled out by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
  /** The total upcharge for this choice configuration, including modifiers, deal-based discounts, and selectedQuantity */
  totalUpcharge?: Maybe<Money>;
  /** The upcharge attributable to the choice variant (base price + slot/modifier prices) before discounts are applied */
  upcharge?: Maybe<Money>;
};

export type ConfiguredBundleInput = {
  bundleCode: Scalars['ExternalID']['input'];
  configuredChoices: Array<ConfiguredChoiceInput>;
};

/** Input for updating a configured bundle in a cart. */
export type ConfiguredBundleUpdate = {
  /** The configured choices for the bundle */
  configuredChoices?: InputMaybe<Array<ConfiguredChoiceInput>>;
  /** The configured bundle's lineItem ID */
  lineItemId: Scalars['UUID']['input'];
  /**
   * Brand Specific Data being updated in a bundle line item.
   * If omitted, existing data will remain unchanged. If null, existing data will be removed.
   */
  metafields?: InputMaybe<Array<MetafieldInput>>;
  /** The quantity of the bundle */
  quantity?: InputMaybe<Scalars['PositiveInt']['input']>;
  /** Any additional information about the bundle the customer wants to send to the kitchen. */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

export type ConfiguredChoiceInput = {
  choiceCode: Scalars['ExternalID']['input'];
  configuredProduct: ConfiguredProductInput;
  /** How many of this choice configuration the customer is ordering. */
  selectedQuantity?: Scalars['PositiveInt']['input'];
  /** Any additional information about the choice configuration the customer wants to send to the kitchen. */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** Allows a choice to inherit the price of the selected variant. Corresponds to 'CONFIGURED_CHOICE_PRICING'. */
export type ConfiguredChoicePricing = {
  __typename?: 'ConfiguredChoicePricing';
  /** The pricing configurations for each choice. */
  choicePricingConfigurations: Array<ChoicePricingConfiguration>;
};

/** The selected configuration for the product */
export type ConfiguredProduct = {
  __typename?: 'ConfiguredProduct';
  /** The name of the product */
  name: Scalars['String']['output'];
  /** The associated `Product` entity */
  product: Product;
  /** The selected modifiers */
  selectedModifiers: Array<SelectedSlot>;
  /** The selected variant */
  variant: ProductVariant;
};

export type ConfiguredProductInput = {
  productCode: Scalars['ExternalID']['input'];
  selectedModifiers: Array<SelectedSlotInput>;
  variantCode: Scalars['ExternalID']['input'];
};

/** Input for updating a configured product in a cart. */
export type ConfiguredProductUpdate = {
  /** The configured product's lineItem ID */
  lineItemId: Scalars['UUID']['input'];
  /**
   * Brand Specific Data being updated in a product line item.
   * If omitted, existing data will remain unchanged. If null, existing data will be removed.
   */
  metafields?: InputMaybe<Array<MetafieldInput>>;
  /** The configured product's quantity */
  quantity?: InputMaybe<Scalars['PositiveInt']['input']>;
  /** The configured product's selected modifiers */
  selectedModifiers?: InputMaybe<Array<SelectedSlotInput>>;
  /** The configured product's special instructions */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
  /** The configured product's variant code */
  variantCode?: InputMaybe<Scalars['ExternalID']['input']>;
};

/** Represents an error during confirmIdentifierChange processing. */
export type ConfirmIdentifierChangeError = Error & {
  __typename?: 'ConfirmIdentifierChangeError';
  /** Indicates reason of the error, that may be one of: invalid_code (code not found in system), code_consumed (code was already used), code_expired (code expired) or customer_not_found (unlikely to happen in normal operation run) */
  message: Scalars['String']['output'];
};

export type ConfirmIdentifierChangeInput = {
  confirmationCode: Scalars['String']['input'];
};

export type ConfirmIdentifierChangeResponse = ConfirmIdentifierChangeError | ConfirmIdentifierChangeSuccess | CustomerProfileRequirementError;

export type ConfirmIdentifierChangeSuccess = {
  __typename?: 'ConfirmIdentifierChangeSuccess';
  customer: Customer;
};

/** Represents error response to confirmIdentifierVerification or confirmCustomerIdentifierVerification */
export type ConfirmIdentifierVerificationError = Error & {
  __typename?: 'ConfirmIdentifierVerificationError';
  /** Reason of the error */
  message: Scalars['String']['output'];
};

/** Input for confirmIdentifierVerification */
export type ConfirmIdentifierVerificationInput = {
  /** Code that was sent to Customer's identifier by the brand */
  verificationCode: Scalars['String']['input'];
};

/** Represents response to confirmIdentifierVerification */
export type ConfirmIdentifierVerificationResponse = ConfirmIdentifierVerificationError | ConfirmIdentifierVerificationSuccess;

/** Represents successful response to confirmIdentifierVerification or confirmCustomerIdentifierVerification */
export type ConfirmIdentifierVerificationSuccess = {
  __typename?: 'ConfirmIdentifierVerificationSuccess';
  /** Customer */
  customer: Customer;
};

/** dropoffAt and pickupAt cannot be used simultaneously. */
export type ConflictingTimeArgumentsError = Error & {
  __typename?: 'ConflictingTimeArgumentsError';
  message: Scalars['String']['output'];
};

/** Type representing the customer is requesting contactless handoff mode. */
export type ContactlessDeliveryHandoffMode = CartHandoffMode & {
  __typename?: 'ContactlessDeliveryHandoffMode';
  /** Mode to handoff the order */
  mode: HandoffMode;
};

/** Represents an error that occurred while claiming a loyalty offer */
export type CouldNotClaimLoyaltyOfferError = Error & {
  __typename?: 'CouldNotClaimLoyaltyOfferError';
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

export type CouldNotRedeemLoyaltyRewardError = Error & {
  __typename?: 'CouldNotRedeemLoyaltyRewardError';
  loyaltyRewardId: Scalars['ExternalID']['output'];
  message: Scalars['String']['output'];
};

/** Type representing the customer will pickup the order at the store counter. */
export type CounterPickupHandoffMode = CartHandoffMode & {
  __typename?: 'CounterPickupHandoffMode';
  /** Mode to handoff the order */
  mode: HandoffMode;
};

/** ISO 3166-1 alpha-2 country codes supported by the platform. */
export enum CountryCode {
  /** United Arab Emirates */
  Ae = 'AE',
  /** Australia */
  Au = 'AU',
  /** Bahrain */
  Bh = 'BH',
  /** Brazil */
  Br = 'BR',
  /** Canada */
  Ca = 'CA',
  /** Germany */
  De = 'DE',
  /** Egypt */
  Eg = 'EG',
  /** Spain */
  Es = 'ES',
  /** France */
  Fr = 'FR',
  /** United Kingdom */
  Gb = 'GB',
  /** Indonesia */
  Id = 'ID',
  /** Ireland */
  Ie = 'IE',
  /** Isle of Man */
  Im = 'IM',
  /** India */
  In = 'IN',
  /** Iraq */
  Iq = 'IQ',
  /** Jordan */
  Jo = 'JO',
  /** Japan */
  Jp = 'JP',
  /** South Korea */
  Kr = 'KR',
  /** Kuwait */
  Kw = 'KW',
  /** Kazakhstan */
  Kz = 'KZ',
  /** Morocco */
  Ma = 'MA',
  /** Mexico */
  Mx = 'MX',
  /** Malaysia */
  My = 'MY',
  /** New Zealand */
  Nz = 'NZ',
  /** Oman */
  Om = 'OM',
  /** Peru */
  Pe = 'PE',
  /** Philippines */
  Ph = 'PH',
  /** Poland */
  Pl = 'PL',
  /** Puerto Rico */
  Pr = 'PR',
  /** Saudi Arabia */
  Sa = 'SA',
  /** Singapore */
  Sg = 'SG',
  /** Thailand */
  Th = 'TH',
  /** Turkey */
  Tr = 'TR',
  /** Taiwan */
  Tw = 'TW',
  /** United States */
  Us = 'US',
  /** South Africa */
  Za = 'ZA'
}

/**
 * DEPRECATED. Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
 * Input for creating a full cart.
 */
export type CreateFullCartInput = {
  /**
   * DEPRECATED. Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
   * The dining occasion for this order (e.g., DINE_IN, CARRYOUT, etc.)
   */
  occasion: DiningOccasion;
  /**
   * DEPRECATED. Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
   * The store number where the order will be fulfilled
   */
  storeNumber: Scalars['String']['input'];
};

/**
 * DEPRECATED. Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
 * CreateFullCart
 */
export type CreateFullCartResponse = CartMutationConflictError | CreateFullCartSuccess | StoreNotFoundError;

/**
 * DEPRECATED. Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
 * A successful create full cart response.
 */
export type CreateFullCartSuccess = {
  __typename?: 'CreateFullCartSuccess';
  /**
   * The cart
   * @deprecated Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
   */
  cart: Cart;
};

export type CreatePaymentTokenInput = {
  payload: Scalars['String']['input'];
};

export type CreatePaymentTokenResponse = CreatePaymentTokenSuccess | PaymentProcessorError;

export type CreatePaymentTokenSuccess = {
  __typename?: 'CreatePaymentTokenSuccess';
  paymentToken: Scalars['String']['output'];
};

/** A saved payment method input type */
export type CreateSavedPaymentMethodInput = {
  /** Url to the image that visually represents the saved card */
  imageUrl?: InputMaybe<Scalars['URL']['input']>;
  /** The payment method name */
  name?: InputMaybe<Scalars['String']['input']>;
  /** A token representing the payment method */
  paymentToken: Scalars['String']['input'];
};

/** A union of the possible responses for creating a saved payment method */
export type CreateSavedPaymentMethodResponse = AddSavedPaymentMethodError | AddSavedPaymentMethodSuccess | PaymentSessionNotFoundError;

/** Represents results of credProps extension, had it be ran */
export type CredentialPropertiesInput = {
  /** Whether the credentials are discoverable */
  rk: Scalars['Boolean']['input'];
};

export type CurbsideVehicleHandoffInput = {
  /** Where to put the food, ex: Driver Window/Trunk */
  foodPlacement?: InputMaybe<Scalars['String']['input']>;
  vehicleColor?: InputMaybe<Scalars['String']['input']>;
  /** Make/Model/Features */
  vehicleDescription?: InputMaybe<Scalars['String']['input']>;
};

/** Type representing the details for curbside vehicle handoff mode. */
export type CurbsideVehicleHandoffMode = CartHandoffMode & {
  __typename?: 'CurbsideVehicleHandoffMode';
  /** Where in the car the order should be placed (trunk, hand it to driver, back seat, etc) */
  foodPlacement?: Maybe<Scalars['String']['output']>;
  /** Mode to handoff the order */
  mode: HandoffMode;
  /** Color of the vehicle */
  vehicleColor?: Maybe<Scalars['String']['output']>;
  /** Make/Model/Description of the vehicle */
  vehicleDescription?: Maybe<Scalars['String']['output']>;
};

/** Three-letter currency codes supported by the platform. */
export enum CurrencyCode {
  /** United Arab Emirates Dirham */
  Aed = 'AED',
  /** Australian Dollar */
  Aud = 'AUD',
  /** Bahraini Dinar */
  Bhd = 'BHD',
  /** Brazilian Real */
  Brl = 'BRL',
  /** Canadian Dollar */
  Cad = 'CAD',
  /** Egyptian Pound */
  Egp = 'EGP',
  /** Euro */
  Eur = 'EUR',
  /** Pound Sterling */
  Gbp = 'GBP',
  /** Indonesian Rupiah */
  Idr = 'IDR',
  /** Indian Rupee */
  Inr = 'INR',
  /** Iraqi Dinar */
  Iqd = 'IQD',
  /** Jordanian Dinar */
  Jod = 'JOD',
  /** Japanese Yen */
  Jpy = 'JPY',
  /** South Korean Won */
  Krw = 'KRW',
  /** Kuwaiti Dinar */
  Kwd = 'KWD',
  /** Kazakhstani Tenge */
  Kzt = 'KZT',
  /** Moroccan Dirham */
  Mad = 'MAD',
  /** Mexican Peso */
  Mxn = 'MXN',
  /** Malaysian Ringgit */
  Myr = 'MYR',
  /** New Zealand Dollar */
  Nzd = 'NZD',
  /** Omani Rial */
  Omr = 'OMR',
  /** Peruvian Sol */
  Pen = 'PEN',
  /** Philippine Peso */
  Php = 'PHP',
  /** Polish Zloty */
  Pln = 'PLN',
  /** Saudi Riyal */
  Sar = 'SAR',
  /** Singapore Dollar */
  Sgd = 'SGD',
  /** Thai Baht */
  Thb = 'THB',
  /** Turkish Lira */
  Try = 'TRY',
  /** New Taiwan Dollar */
  Twd = 'TWD',
  /** United States Dollar */
  Usd = 'USD',
  /** South African Rand */
  Zar = 'ZAR'
}

/** An error indicating the provided currency does not match the expected currency of the order. */
export type CurrencyNotMatchingError = Error & {
  __typename?: 'CurrencyNotMatchingError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** An error indicating that a provided currency is not supported. */
export type CurrencyNotSupportedError = Error & {
  __typename?: 'CurrencyNotSupportedError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** Represents a customer */
export type Customer = Node & {
  __typename?: 'Customer';
  /** Loyalty Offers available for the customer to claim, which can be converted to redeemable offers upon acceptance */
  claimableLoyaltyOffers: LoyaltyOfferConnection;
  /** Customer unique identifier */
  customerId: Scalars['UUID']['output'];
  /** Contains lists of the customer's favorites */
  favorites?: Maybe<CustomerFavorites>;
  /** Transitional data for customer registration process */
  guestProfile?: Maybe<GuestProfile>;
  id: Scalars['ID']['output'];
  /** A list of user & system events associated with a customer's usage history */
  loyaltyActivities: LoyaltyActivityConnection;
  /** A list of user's achievements as representated with badges */
  loyaltyBadges: LoyaltyBadgeConnection;
  /** Details of the user's loyalty account. Includes point balance and tier status */
  loyaltyProfile?: Maybe<LoyaltyProfile>;
  /** Marketing preferences for the customer */
  marketingPreferences?: Maybe<CustomerMarketingPreferences>;
  /** Profile data for the registered customers and null for guest users */
  profile?: Maybe<CustomerProfile>;
  /** Loyalty Offers available for the customer to redeem */
  redeemableCustomerLoyaltyOffers: CustomerLoyaltyOfferConnection;
  /** A customer's challenges that are still in-progress or not started */
  redeemableLoyaltyChallenges: LoyaltyChallengeConnection;
  /** Loyalty Offers available for redemption */
  redeemableLoyaltyOffers: LoyaltyOfferConnection;
  /** Loyalty Rewards available for redemption */
  redeemableLoyaltyRewards: LoyaltyRewardConnection;
};


/** Represents a customer */
export type CustomerClaimableLoyaltyOffersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  allowDuplicates?: InputMaybe<Scalars['Boolean']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** Represents a customer */
export type CustomerLoyaltyActivitiesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  timeRange?: InputMaybe<LoyaltyActivityTimeRangeInput>;
  types?: InputMaybe<Array<LoyaltyActivityType>>;
};


/** Represents a customer */
export type CustomerLoyaltyBadgesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** Represents a customer */
export type CustomerRedeemableCustomerLoyaltyOffersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  allowDuplicatePromotions?: InputMaybe<Scalars['Boolean']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<RedeemableCustomerLoyaltyOffersOrderByInput>;
};


/** Represents a customer */
export type CustomerRedeemableLoyaltyChallengesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  salesChannels?: InputMaybe<Array<SalesChannel>>;
};


/** Represents a customer */
export type CustomerRedeemableLoyaltyOffersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  allowDuplicatePromotions?: InputMaybe<Scalars['Boolean']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  loyaltyOfferIds?: InputMaybe<Array<InputMaybe<Scalars['ExternalID']['input']>>>;
  orderBy?: InputMaybe<RedeemableLoyaltyOfferOrderByInput>;
  salesChannels?: InputMaybe<Array<SalesChannel>>;
  storeNumber?: InputMaybe<Scalars['ExternalID']['input']>;
  timezone?: InputMaybe<Scalars['Timezone']['input']>;
};


/** Represents a customer */
export type CustomerRedeemableLoyaltyRewardsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  categories?: InputMaybe<Array<Scalars['String']['input']>>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  salesChannels?: InputMaybe<Array<SalesChannel>>;
};

/** Represents customer address */
export type CustomerAddress = Address & {
  __typename?: 'CustomerAddress';
  /** The first line of the address. Typically the street address or PO Box number */
  address1?: Maybe<Scalars['String']['output']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit */
  address2?: Maybe<Scalars['String']['output']>;
  /** The Address UUID */
  addressId: Scalars['UUID']['output'];
  /** The name of the city, district, village, or town */
  city?: Maybe<Scalars['String']['output']>;
  /** Company */
  company?: Maybe<Scalars['String']['output']>;
  /** Contact phone number associated with the address */
  countryCode: CountryCode;
  /** Whether this is the default address for the customer */
  default: Scalars['Boolean']['output'];
  /** Delivery instructions */
  deliveryInstructions?: Maybe<Scalars['String']['output']>;
  /** External delivery zone code */
  externalDeliveryZoneCode?: Maybe<Scalars['ExternalID']['output']>;
  /** Type of location e.g. residential, office etc */
  locationType?: Maybe<Scalars['NonEmptyString']['output']>;
  /** A label for this address i.e. My House */
  name?: Maybe<Scalars['String']['output']>;
  /** Contact phone number associated with the address */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** The coordinates pinpointing to this location */
  position?: Maybe<GeoJsonPoint>;
  /** The zip or postal code of the address */
  postalCode?: Maybe<Scalars['PostalCode']['output']>;
  /** The two-letter code for the region of the address, such as the province, state, or district */
  state?: Maybe<Scalars['String']['output']>;
  /** Date of last update */
  updatedAt: Scalars['DateTime']['output'];
};

/** Represents connection type for paginated addresses */
export type CustomerAddressConnection = {
  __typename?: 'CustomerAddressConnection';
  /** A list of edges. */
  edges: Array<CustomerAddressEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** Represents address page */
export type CustomerAddressEdge = {
  __typename?: 'CustomerAddressEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<CustomerAddress>;
};

/** Input type for adding an address */
export type CustomerAddressInput = {
  /** The first line of the address. Typically the street address or PO Box number */
  address1?: InputMaybe<Scalars['String']['input']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit */
  address2?: InputMaybe<Scalars['String']['input']>;
  /** The name of the city, district, village, or town */
  city?: InputMaybe<Scalars['String']['input']>;
  /** Company */
  company?: InputMaybe<Scalars['String']['input']>;
  /** The two-letter country of the address */
  countryCode?: InputMaybe<CountryCode>;
  /** Whether this is the default address for the customer */
  default?: InputMaybe<Scalars['Boolean']['input']>;
  /** Delivery instructions */
  deliveryInstructions?: InputMaybe<Scalars['String']['input']>;
  /** External delivery zone code */
  externalDeliveryZoneCode?: InputMaybe<Scalars['ExternalID']['input']>;
  /** Type of location e.g. residential, office etc */
  locationType?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** A label for this address i.e. My House */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Contact phone number associated with the address */
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
  /** The coordinates pinpointing to this location */
  position?: InputMaybe<GeoJsonPointInput>;
  /** The zip or postal code of the address */
  postalCode?: InputMaybe<Scalars['PostalCode']['input']>;
  /** The two-letter code for the region of the address, such as the province, state, or district */
  state?: InputMaybe<Scalars['String']['input']>;
};

/** Represents an error on address not being found when processing updateCustomerAddress */
export type CustomerAddressNotFoundError = Error & {
  __typename?: 'CustomerAddressNotFoundError';
  /** Id of the address that wasn't found */
  addressId: Scalars['UUID']['output'];
  /** Description of the error */
  message: Scalars['String']['output'];
};

/** Container for a customer's favorites */
export type CustomerFavorites = {
  __typename?: 'CustomerFavorites';
  /** The paginated favorite items - products and bundles - for a customer */
  items: FavoriteItemConnection;
  /** The paginated favorite orders for a customer */
  orders: FavoriteOrderConnection;
  /** The paginated favorite stores for a customer */
  stores: FavoriteStoreConnection;
};


/** Container for a customer's favorites */
export type CustomerFavoritesItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<FavoriteItemOrderByInput>;
};


/** Container for a customer's favorites */
export type CustomerFavoritesOrdersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  orderBy?: InputMaybe<FavoriteOrderOrderByInput>;
};


/** Container for a customer's favorites */
export type CustomerFavoritesStoresArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Error returned when a field does not match the org's field requirement */
export type CustomerFieldRequirementError = Error & {
  __typename?: 'CustomerFieldRequirementError';
  /** Description of the error on the field */
  message: Scalars['String']['output'];
  /** Field that caused an error */
  path: Scalars['String']['output'];
};

/** Available values for customer gender */
export enum CustomerGender {
  /** Female */
  Female = 'FEMALE',
  /** Male */
  Male = 'MALE',
  /** Other */
  Other = 'OTHER',
  /** Customer chose not to say */
  Undisclosed = 'UNDISCLOSED'
}

/** Represents fields that can be configured by brand as unique & required (identifiers) */
export enum CustomerIdentifierType {
  /** Email */
  Email = 'EMAIL',
  /** Phone */
  Phone = 'PHONE'
}

/** Represents a loyalty offer instance that has been issued to a specific customer */
export type CustomerLoyaltyOffer = {
  __typename?: 'CustomerLoyaltyOffer';
  /** Categories associated with the offer */
  categories: Array<Scalars['String']['output']>;
  /** Unique identifier for the customer loyalty offer */
  customerLoyaltyOfferId: Scalars['ExternalID']['output'];
  /** Detailed description of the offer */
  description?: Maybe<Scalars['String']['output']>;
  /** Extra details about the offer */
  details?: Maybe<Scalars['String']['output']>;
  /** Offer expiration date and time */
  endTime?: Maybe<Scalars['DateTime']['output']>;
  /** URL to the offer's main image */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Identifier of the parent loyalty offer this customer-specific offer is based on */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Additional metadata associated with the offer */
  metadata?: Maybe<Scalars['String']['output']>;
  /** Linked promotion details */
  promotion?: Maybe<Promotion>;
  /** Offer start date and time */
  startTime?: Maybe<Scalars['DateTime']['output']>;
  /** URL to the offer's thumbnail image */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** Title of the loyalty offer */
  title?: Maybe<Scalars['String']['output']>;
};

/** Represents a paginated connection of customer loyalty offers */
export type CustomerLoyaltyOfferConnection = {
  __typename?: 'CustomerLoyaltyOfferConnection';
  /** A list of edges representing customer loyalty offers */
  edges: Array<CustomerLoyaltyOfferEdge>;
  /** Pagination information for this connection */
  pageInfo: PageInfo;
};

/** Represents an edge in a paginated list of customer loyalty offers */
export type CustomerLoyaltyOfferEdge = {
  __typename?: 'CustomerLoyaltyOfferEdge';
  /** A cursor for use in pagination */
  cursor: Scalars['String']['output'];
  /** The customer loyalty offer associated with this edge */
  node?: Maybe<CustomerLoyaltyOffer>;
};

/** Available values for customer marital status */
export enum CustomerMaritalStatus {
  /** Divorced or formerly in civil partnership */
  Divorced = 'DIVORCED',
  /** Married or registered a civil partnership */
  Married = 'MARRIED',
  /** Never married and never registered a civil partnership */
  NeverMarried = 'NEVER_MARRIED',
  /** Separated, but in legal marriage or civil partnership */
  Separated = 'SEPARATED',
  /** Customer chose not to say */
  Undisclosed = 'UNDISCLOSED',
  /** Widowed or surviving partner from civil partnership */
  Widowed = 'WIDOWED'
}

/** Represents marketing preference record */
export type CustomerMarketingPreferences = {
  __typename?: 'CustomerMarketingPreferences';
  /** Whether the customer has opted into email marketing */
  email: Scalars['Boolean']['output'];
  /** Whether the customer has opted into sms marketing */
  sms: Scalars['Boolean']['output'];
  /** Last update date */
  updatedAt: Scalars['DateTime']['output'];
};

/** Represents an error indicating the customer could not be found */
export type CustomerNotFoundError = Error & {
  __typename?: 'CustomerNotFoundError';
  /** The ID of the customer that could not be found */
  customerId: Scalars['UUID']['output'];
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

/** Order that has been applied. */
export type CustomerOrder = {
  __typename?: 'CustomerOrder';
  /** Represent applied Loyalty of the order */
  appliedLoyalty: OrderAppliedLoyalty;
  /**
   * DEPRECATED: Use in the future promotions instead.
   * Effects that ended up in the order after applying promotions,
   * are not promotions themselves and do not contain any data
   * (an array of required items as promotions does)
   * about required items.
   * @deprecated Will be replaced by promotions
   */
  appliedPromotions: Array<OrderAppliedPromotion>;
  /** Authorized loyalty metrics for the order */
  authorizedLoyaltyMetrics?: Maybe<OrderAuthorizeLoyaltyMetrics>;
  /** Items that appear below the line items in a receipt, ie. Fee, subtotals etc */
  belowLineItems: OrderBelowLineItems;
  /** Optional order brand data */
  brandData?: Maybe<OrderBrandData>;
  /** Customer agent Id associated with the order. */
  businessUserId?: Maybe<Scalars['ID']['output']>;
  /** Cancellation date of an order */
  canceledAt?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesChannel the Order was placed via */
  channel: SalesChannel;
  /** Whether a request was received to begin preparing the food */
  commitRequested: Scalars['Boolean']['output'];
  /** It is an agreement to pick an order from a store, and to have that order delivered to the customer. */
  delivery?: Maybe<Delivery>;
  /** 3rd Party promotions for the Order. */
  externalPromotions: Array<ExternalPromotion>;
  /**
   * Order failed reason
   * @deprecated Will be replaced by statusReason
   */
  failureReason?: Maybe<Scalars['String']['output']>;
  /** Represents the method by which the order should be handed over; the specific type varies based on the handoffMode enum value specified in the input */
  handoffMode?: Maybe<OrderHandoffMode>;
  /** Non unique customer-facing order id that can be associated with the order */
  inStoreOrderId?: Maybe<Scalars['String']['output']>;
  /** Non unique customer-facing alphanumeric order number provided by the POS or brands that can be associated with the order. This field is used for display purposes only. */
  inStoreOrderNumber?: Maybe<Scalars['ExternalID']['output']>;
  /**
   * Indicates whether the order is for a guest (true) or a registered customer (false).
   * Registered customers typically have an associated loyalty account, enabling points earning and redemption features for their orders.
   */
  isGuest: Scalars['Boolean']['output'];
  /** Represent products added to an order */
  lineItems: Array<OrderLineItem>;
  /** Metafield associated with this order */
  metafield?: Maybe<Metafield>;
  /** Metafields associated with this order */
  metafields: MetafieldConnection;
  /** Describe the event of the order */
  occasion: DiningOccasion;
  /** Unique ID for the order. */
  orderId: Scalars['UUID']['output'];
  /** A human-friendly identifier for the order. Not necessarily unique */
  orderNumber: Scalars['String']['output'];
  /** Contains storeNumber and timezone */
  orderStore?: Maybe<OrderStore>;
  /** The time the order was placed */
  orderTime: Scalars['DateTime']['output'];
  /** The Type of the Order */
  orderType: OrderType;
  /** Brands are able to directly override the amount the customer owes for a lineItem, fee, or subtotal */
  overrides: Array<OrderOverride>;
  /** Owner of an order */
  owner?: Maybe<Customer>;
  /** The owner can cancel an order */
  ownerCanCancel: Scalars['Boolean']['output'];
  /** Represent customer's payment instruments */
  paymentMethods: Array<OrderPaymentMethod>;
  /** ID of the previous order. This is used for cancel and reorder. */
  previousOrderId?: Maybe<Scalars['UUID']['output']>;
  /** The approximate time the order would get to the customer */
  promisedTime: Scalars['DateTime']['output'];
  /**
   * Instances of a Promotions that have been applied to the order.
   * If a promotion is applied more than once to the order, there will be
   * multiple entries, with a unique orderPromotionId.
   */
  promotions: Array<OrderPromotion>;
  /** Customer details */
  recipient: OrderRecipient;
  /** The time the customer requested to receive their food */
  requestedTime?: Maybe<Scalars['DateTime']['output']>;
  /** Determine at which stage an order is at */
  status: OrderStatus;
  /** Reason the order is in a specific state */
  statusReason?: Maybe<Scalars['String']['output']>;
  /** Reason code for why the order is in a specific state */
  statusReasonCode?: Maybe<Scalars['NonEmptyString']['output']>;
  /**
   * Represents a location (online or physical) that sells products and fulfills customer orders
   * @deprecated Will be replaced by orderStore
   */
  store?: Maybe<Store>;
  /** The total amount of an order */
  total: Money;
};


/** Order that has been applied. */
export type CustomerOrderMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** Order that has been applied. */
export type CustomerOrderMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Represents a passkey registered for the customer */
export type CustomerPasskey = {
  __typename?: 'CustomerPasskey';
  /** Authenticator attestation global unique identifier */
  aaguid: Scalars['UUID']['output'];
  /** Date passkey was created */
  createdAt: Scalars['DateTime']['output'];
  /** Credential identifier */
  credentialId: Scalars['ID']['output'];
  /** Date passkey was last verified */
  lastVerifiedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Unique passkey identifier */
  passkeyId: Scalars['UUID']['output'];
};

/** Represents connection type for paginated addresses */
export type CustomerPasskeyConnection = {
  __typename?: 'CustomerPasskeyConnection';
  /** A list of edges. */
  edges: Array<CustomerPasskeyEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** Represents address page */
export type CustomerPasskeyEdge = {
  __typename?: 'CustomerPasskeyEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<CustomerPasskey>;
};

/** The core customer profile */
export type CustomerProfile = {
  __typename?: 'CustomerProfile';
  /** Addresses associated with the customer */
  addresses: CustomerAddressConnection;
  /** Birthday */
  birthday?: Maybe<Birthday>;
  /** Date created */
  createdAt: Scalars['DateTime']['output'];
  /** Date deactivated */
  deactivatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Date deleted */
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Customer's email */
  email?: Maybe<Scalars['EmailAddress']['output']>;
  /** Date of last email verification */
  emailLastVerifiedAt?: Maybe<Scalars['DateTime']['output']>;
  /**
   * External identifier provided by brand
   * @deprecated This field is being removed. Start Date 2025-08-08. End Date 2026-02-09
   */
  externalId?: Maybe<Scalars['ExternalID']['output']>;
  /** Customer's first name */
  firstName?: Maybe<Scalars['String']['output']>;
  /** Gender information if provided for the customer */
  gender?: Maybe<CustomerGender>;
  /** Customer's last name */
  lastName?: Maybe<Scalars['String']['output']>;
  /** Marital status if provided by the customer */
  maritalStatus?: Maybe<CustomerMaritalStatus>;
  /** Specific metafield identified by namespace and key */
  metafield?: Maybe<Metafield>;
  /** All metafields in pages */
  metafields: MetafieldConnection;
  /**
   * Optional national identification
   * @deprecated This field is being removed. Start Date 2025-08-08. End Date 2026-02-09
   */
  nationalIdentifier?: Maybe<Scalars['String']['output']>;
  /** Passkeys saved for the customer */
  passkeys: CustomerPasskeyConnection;
  /** Date password expired at */
  passwordExpiredAt?: Maybe<Scalars['DateTime']['output']>;
  /** The primary contact phone number for the customer. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** Date of last phone verification */
  phoneLastVerifiedAt?: Maybe<Scalars['DateTime']['output']>;
  /** ClientId that was used during Customer registration, is set by IDP */
  registrationClientId?: Maybe<Scalars['String']['output']>;
  /** Flow with which customer had been registered */
  registrationFlowId?: Maybe<Scalars['String']['output']>;
  /** Identifier type with which customer account was registered */
  registrationIdentifierType?: Maybe<CustomerIdentifierType>;
  /** Date updated */
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};


/** The core customer profile */
export type CustomerProfileAddressesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** The core customer profile */
export type CustomerProfileMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** The core customer profile */
export type CustomerProfileMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** The core customer profile */
export type CustomerProfilePasskeysArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Error returned when your organization's customer profile requirements return errors with the operation input */
export type CustomerProfileRequirementError = Error & {
  __typename?: 'CustomerProfileRequirementError';
  /** Details on errors by field */
  fieldErrors?: Maybe<Array<CustomerFieldRequirementError>>;
  /** Error message */
  message: Scalars['String']['output'];
};

/** Order Data will be redacted when a Storefront user does not own the order */
export type CustomerRedactedOrder = {
  __typename?: 'CustomerRedactedOrder';
  /** Represent applied Loyalty of the order */
  appliedLoyalty: OrderAppliedLoyalty;
  /**
   * DEPRECATED: Use in the future promotions instead.
   * Effects that ended up in the order after applying promotions,
   * are not promotions themselves and do not contain any data
   * (an array of required items as promotions does)
   * about required items.
   * @deprecated Will be replaced by promotions
   */
  appliedPromotions: Array<OrderAppliedPromotion>;
  /** Items that appear below the line items in a receipt, ie. Fee, subtotals etc */
  belowLineItems: OrderBelowLineItems;
  /** Optional order brand data */
  brandData?: Maybe<OrderBrandData>;
  /** Cancellation date of an order */
  canceledAt?: Maybe<Scalars['DateTime']['output']>;
  /** Unique ID for the customer */
  customerId: Scalars['UUID']['output'];
  /** It is an agreement to pick an order from a store, and to have that order delivered to the customer. */
  delivery?: Maybe<RedactedDelivery>;
  /** Non unique customer-facing order id that can be associated with the order. */
  inStoreOrderId?: Maybe<Scalars['String']['output']>;
  /** Non unique customer-facing alphanumeric order number provided by the POS or brands that can be associated with the order. This field is used for display purposes only. */
  inStoreOrderNumber?: Maybe<Scalars['ExternalID']['output']>;
  /**
   * Indicates whether the order is for a guest (true) or a registered customer (false).
   * Registered customers typically have an associated loyalty account, enabling points earning and redemption features for their orders.
   */
  isGuest: Scalars['Boolean']['output'];
  /** Represent products added to an order */
  lineItems: Array<OrderLineItem>;
  /** Describe the event of the order */
  occasion: DiningOccasion;
  /** Unique ID for the order */
  orderId: Scalars['UUID']['output'];
  /** A human-friendly identifier for the order. Not necessarily unique. */
  orderNumber: Scalars['String']['output'];
  /** Contains storeNumber and timezone */
  orderStore?: Maybe<OrderStore>;
  /** The time the order was placed. */
  orderTime: Scalars['DateTime']['output'];
  /** Brands are able to directly override the amount the customer owes for a lineItem, fee, or subtotal */
  overrides: Array<OrderOverride>;
  /** Represent customer's payment instruments */
  paymentMethods: Array<OrderPaymentMethod>;
  /** The approximate time the order would get to the customer. */
  promisedTime: Scalars['DateTime']['output'];
  /**
   * Instances of a Promotions that have been applied to the order.
   * If a promotion is applied more than once to the order, there will be
   * multiple entries, with a unique orderPromotionId.
   */
  promotions: Array<OrderPromotion>;
  /** Customer details */
  recipient: RedactedRecipient;
  /** The time the customer requested to receive their food. */
  requestedTime?: Maybe<Scalars['DateTime']['output']>;
  /** Determine at which stage an order is at */
  status: OrderStatus;
  /**
   * Represents a location (online or physical) that sells products and fulfills customer orders
   * @deprecated Will be replaced by orderStore
   */
  store: Store;
  /** The total amount of an order */
  total: Money;
};

/** A union of the possible saved payment types */
export type CustomerSavedPaymentMethod = SavedBankCard | SavedGiftCard;

/** The connection type for saved payment method */
export type CustomerSavedPaymentMethodConnection = {
  __typename?: 'CustomerSavedPaymentMethodConnection';
  /** A list of edges. */
  edges: Array<CustomerSavedPaymentMethodEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a saved payment connection */
export type CustomerSavedPaymentMethodEdge = {
  __typename?: 'CustomerSavedPaymentMethodEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<CustomerSavedPaymentMethod>;
};

/** An error used to indicate Cybersource's Capture Token has expired */
export type CybersourceCaptureContextTokenExpiredError = Error & {
  __typename?: 'CybersourceCaptureContextTokenExpiredError';
  /** The error message */
  message: Scalars['String']['output'];
};

/** An error used to indicate Cybersource's Capture Token is invalid */
export type CybersourceCaptureContextTokenInvalidError = Error & {
  __typename?: 'CybersourceCaptureContextTokenInvalidError';
  /** The error message */
  message: Scalars['String']['output'];
};

export type CybersourceTransientTokenExpiredError = Error & {
  __typename?: 'CybersourceTransientTokenExpiredError';
  message: Scalars['String']['output'];
};

export type CybersourceTransientTokenInvalidError = Error & {
  __typename?: 'CybersourceTransientTokenInvalidError';
  message: Scalars['String']['output'];
};

/** A local date and time value without timezone information separated into two fields: date and time. */
export type DateTimeWithoutZone = {
  __typename?: 'DateTimeWithoutZone';
  /** The date component of the datetime. */
  date: Scalars['Date']['output'];
  /** The time component of the datetime. */
  time: Scalars['TimeWithoutZone']['output'];
};

/** A date and time input without timezone information. */
export type DateTimeWithoutZoneInput = {
  /** The date component of the datetime. */
  date: Scalars['Date']['input'];
  /** The time component of the datetime */
  time: Scalars['TimeWithoutZone']['input'];
};

/** A schedule used by multiple entities. */
export type Daypart = {
  __typename?: 'Daypart';
  /** The brand-provided unique identifier of the daypart. */
  daypartCode: Scalars['ExternalID']['output'];
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The display name of the daypart. */
  name: Scalars['NonEmptyString']['output'];
  /** The schedule for the daypart. */
  schedule: Array<OccasionTimeFrame>;
};


/** A schedule used by multiple entities. */
export type DaypartMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A schedule used by multiple entities. */
export type DaypartMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** The connection type for a daypart. */
export type DaypartConnection = {
  __typename?: 'DaypartConnection';
  /** A list of edges. */
  edges: Array<DaypartEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type DaypartEdge = {
  __typename?: 'DaypartEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<Daypart>;
};

export type DeactivateAccountResponse = DeactivateAccountSuccess;

export type DeactivateAccountSuccess = {
  __typename?: 'DeactivateAccountSuccess';
  customer: Customer;
};

/** The DeclinedPaymentMethod */
export type DeclinedPaymentMethod = {
  /** Amount requested */
  amount: Money;
  /** Any amount uncovered by the provided payment method */
  amountDue?: Maybe<Money>;
  /** The last four digits of the payment method. */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Decline message */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethodType: PaymentMethodType;
  /** Decline status */
  status: PaymentApprovalStatus;
};

/** The default modifiers of a variant represented at a slot. */
export type DefaultModifier = {
  __typename?: 'DefaultModifier';
  /**
   * The list of default modifiers on this slot.
   * @deprecated Use 'DefaultModifier.selectedModifiers' instead
   */
  modifiers: Array<SelectedModifier>;
  /** The customer-facing display name of the slot */
  name?: Maybe<Scalars['String']['output']>;
  /** The list of default modifiers on this slot. */
  selectedModifiers: Array<SelectedDefaultModifier>;
  /** The brand-provided, stable identifier for the slot containing the default modifiers. */
  slotCode: Scalars['ExternalID']['output'];
};

/** An error for a payment delete operation */
export type DeleteSavedPaymentMethodError = Error & {
  __typename?: 'DeleteSavedPaymentMethodError';
  /** Error message */
  message: Scalars['String']['output'];
};

/** A payment method delete input type */
export type DeleteSavedPaymentMethodInput = {
  /** The payment method identifier */
  paymentMethodId: Scalars['String']['input'];
};

/** A union of the possible responses for a payment method delete */
export type DeleteSavedPaymentMethodResponse = DeleteSavedPaymentMethodError | DeleteSavedPaymentMethodSuccess;

/** A successful payment method delete */
export type DeleteSavedPaymentMethodSuccess = {
  __typename?: 'DeleteSavedPaymentMethodSuccess';
  /** The saved payment method details */
  paymentMethod?: Maybe<CustomerSavedPaymentMethod>;
};

/** A type to represent a delivery. */
export type Delivery = {
  __typename?: 'Delivery';
  /** Unique ID for the delivery. */
  deliveryId: Scalars['UUID']['output'];
  estimatedDeliveryTime?: Maybe<Scalars['DateTime']['output']>;
  estimatedPickupTime?: Maybe<Scalars['DateTime']['output']>;
  fee: Money;
  fees: Array<DeliveryFee>;
  order?: Maybe<CustomerOrder>;
  status: DeliveryStatus;
  trackingUrl: Scalars['URL']['output'];
};

/** A customer address */
export type DeliveryAddress = Address & {
  __typename?: 'DeliveryAddress';
  /** The first line of the address. Typically the street address or PO Box number. */
  address1: Scalars['String']['output'];
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: Maybe<Scalars['String']['output']>;
  /** The name of the city, district, village, or town. */
  city: Scalars['String']['output'];
  /** The name of the customer's company or organization. */
  company?: Maybe<Scalars['String']['output']>;
  /** The two-letter country of the address. */
  countryCode: CountryCode;
  /** Instructions for the delivery driver i.e. ring doorbell */
  deliveryInstructions?: Maybe<Scalars['String']['output']>;
  /** Formatted using E.164 standard. For example, _+16135551111_. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** The zip or postal code of the address. */
  postalCode: Scalars['PostalCode']['output'];
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state: Scalars['String']['output'];
};

/** Address information for a delivery */
export type DeliveryAddressInput = {
  /** The first line of the address. Typically the street address or PO Box number. */
  address1: Scalars['String']['input'];
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: InputMaybe<Scalars['String']['input']>;
  /** The name of the city, district, village, or town. */
  city: Scalars['String']['input'];
  /** The name of the customer's company or organization. */
  company?: InputMaybe<Scalars['String']['input']>;
  /** The two-letter country of the address. */
  countryCode: CountryCode;
  /** Instructions for the delivery driver i.e. ring doorbell */
  deliveryInstructions?: InputMaybe<Scalars['String']['input']>;
  /** Formatted using E.164 standard. For example, _+16135551111_ */
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
  /** The coordinates to pinpoint this address */
  position?: InputMaybe<GeoJsonPointInput>;
  /** The zip or postal code of the address. */
  postalCode: Scalars['PostalCode']['input'];
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state: Scalars['String']['input'];
};

/**
 * The position for delivery address is required if the cart is localized to a store that use delivery zones.
 * Prompt Customer to add position their delivery address.
 */
export type DeliveryAddressRequiresPosition = OrderabilityConflict & {
  __typename?: 'DeliveryAddressRequiresPosition';
  address: CartDeliveryAddress;
  message: Scalars['String']['output'];
};

/** Searchable address fields */
export type DeliveryAddressSearchInput = {
  /** The first line of the address. Typically the street address or PO Box number. */
  address1?: InputMaybe<Scalars['String']['input']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: InputMaybe<Scalars['String']['input']>;
  /** The name of the city, district, village, or town. */
  city?: InputMaybe<Scalars['String']['input']>;
  /** The name of the customer's company or organization. */
  company?: InputMaybe<Scalars['String']['input']>;
  /** The two-letter country of the address. */
  countryCode?: InputMaybe<CountryCode>;
  /** The type of location that is used to support additional address info such as dwelling code. */
  locationType?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** Formatted using E.164 standard. For example, _+16135551111_. */
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
  /** The zip or postal code of the address. */
  postalCode?: InputMaybe<Scalars['PostalCode']['input']>;
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state?: InputMaybe<Scalars['String']['input']>;
};

export type DeliveryEstimate = {
  __typename?: 'DeliveryEstimate';
  /** Delivery Fee. */
  amount: Money;
  /** Estimated time of when the delivery will be dropped off. */
  dropoffAt?: Maybe<Scalars['DateTime']['output']>;
  fees: Array<DeliveryFee>;
  /** Estimated time of when the order will be picked up. */
  pickupAt?: Maybe<Scalars['DateTime']['output']>;
};

export type DeliveryEstimateResponse = CannotDeliverToAddressError | ConflictingTimeArgumentsError | DeliveryEstimate | DeliveryProviderError | DeliveryProviderNotEnabledError | FutureTimeExpectedError | MissingTimeArgumentsError | PastMaxDeliveryTimeError;

/**
 * Input type for customer information when delivery validation is requested.
 * All included fields are used for validation against the delivery provider's API.
 * The phone is required for DOORDASH delivery provider.
 */
export type DeliveryEstimateWithValidationRecipientInput = {
  /** The phone number of the customer. */
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
};

/**
 * Response union for delivery estimate with optional validation.
 * Can return either a successful response with delivery estimate and validation status,
 * or various error types for validation failures or delivery estimation issues.
 */
export type DeliveryEstimateWithValidationResponse = CannotDeliverToAddressError | ConflictingTimeArgumentsError | DeliveryEstimate | DeliveryProviderError | DeliveryProviderNotEnabledError | FutureTimeExpectedError | InvalidDeliveryPhoneNumberError | MissingTimeArgumentsError | PastMaxDeliveryTimeError;

export type DeliveryFee = {
  __typename?: 'DeliveryFee';
  /** The amount of the fee. */
  amount: Money;
  /** The display name of the delivery fee. */
  name: Scalars['String']['output'];
  /** The type of the fee. */
  type: FeeType;
};

export type DeliveryItemInput = {
  /** Description of the item being delivered. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** The productId or bundleId of the item. */
  itemId?: InputMaybe<Scalars['UUID']['input']>;
  /** Name of the item being delivered. */
  name: Scalars['String']['input'];
  /** Quantity of the item being delivered. */
  quantity?: InputMaybe<Scalars['PositiveInt']['input']>;
};

/** The delivery operation is not available for the requested deliveryProvider. */
export type DeliveryOperationNotAvailableForProviderError = Error & {
  __typename?: 'DeliveryOperationNotAvailableForProviderError';
  deliveryProvider: DeliveryProvider;
  message: Scalars['String']['output'];
};

export enum DeliveryProvider {
  Doordash = 'DOORDASH',
  Internal = 'INTERNAL',
  MockDoordash = 'MOCK_DOORDASH'
}

/** The delivery provider responded with an bad request or internal error. */
export type DeliveryProviderError = Error & {
  __typename?: 'DeliveryProviderError';
  message: Scalars['String']['output'];
};

/** The requested StoreDeliveryProvider has not be enabled at this store. */
export type DeliveryProviderNotEnabledError = Error & {
  __typename?: 'DeliveryProviderNotEnabledError';
  message: Scalars['String']['output'];
};

export type DeliveryRecipientInput = {
  address: DeliveryAddressInput;
  email: Scalars['EmailAddress']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  /** The primary contact phone number for the customer. */
  phone: Scalars['PhoneNumber']['input'];
};

export enum DeliveryStatus {
  /** The driver confirmed to do the delivery */
  Active = 'ACTIVE',
  /** The driver confirmed they have arrived at the drop off location */
  ArrivedAtDropoff = 'ARRIVED_AT_DROPOFF',
  /** The driver confirmed they have arrived at the pick up location */
  ArrivedAtPickup = 'ARRIVED_AT_PICKUP',
  /** The delivery was canceled */
  Canceled = 'CANCELED',
  /** The driver had dropped off the delivery at the destination */
  Completed = 'COMPLETED',
  /** The driver is on the way to pickup location */
  EnRouteToDropoff = 'EN_ROUTE_TO_DROPOFF',
  /** The driver is on the way to pickup */
  EnRouteToPickup = 'EN_ROUTE_TO_PICKUP',
  /** Delivery was created */
  Estimated = 'ESTIMATED',
  /** The delivery failed */
  Failed = 'FAILED',
  /** The driver is within the range of the pick up location */
  WithinRangeOfPickup = 'WITHIN_RANGE_OF_PICKUP'
}

/** A store's delivery area, defining geographical boundaries, applicable fees, and order constraints for delivery services. */
export type DeliveryZone = {
  __typename?: 'DeliveryZone';
  /** Platform-generated identifier for this delivery zone. */
  deliveryZoneId: Scalars['UUID']['output'];
  /** Applicable fees to be added to cart when the order address falls in this zone. */
  fees: Array<DeliveryZoneFee>;
  /** A geometry which describes the delivery zone, usually represented with polygons according GeoJSON RFC-7946. */
  geometry: GeoJsonGeometry;
  /** The name of this delivery zone as seen by menu admins. Enforced as unique within org. */
  internalName: Scalars['String']['output'];
  /** Maximum amount of an order to be eligible for this delivery zone. If not defined default store delivery occasion configuration takes precedence. */
  maxOrderAmount?: Maybe<Money>;
  /** Minimum amount of an order to be eligible for this delivery zone. If not defined default store delivery occasion configuration takes precedence. */
  minOrderAmount?: Maybe<Money>;
  /** Human-readable name of this delivery zone. */
  name?: Maybe<Scalars['String']['output']>;
  /** The store this deliery zone has associations with. */
  store: Store;
  /** TimeFrames this delivery zone is eligible for. If not defined default store delivery occasion configuration takes precedence. */
  timeFrames?: Maybe<Array<TimeFrame>>;
  /** Importance of this zone relative to others. A higher value corresponds to greater preference in this zone for delivery at order-time. */
  weight: Scalars['Int']['output'];
};

/** Used for representation of applicable fees specific to a delivery zone. This fee should be of type DELIVERY_FEE as it overrides the delivery fee setup at store level. */
export type DeliveryZoneFee = {
  __typename?: 'DeliveryZoneFee';
  /** The amount the fee incurs. */
  amount: Money;
  /** The display name for the fee. */
  name: Scalars['String']['output'];
  /** The type of the fee. */
  type: FeeType;
};

export type DeviceNotFoundError = Error & {
  __typename?: 'DeviceNotFoundError';
  deviceId: Scalars['UUID']['output'];
  message: Scalars['String']['output'];
};

/** The possible dining occasions for orders. */
export enum DiningOccasion {
  /** Picked up from a store to be consumed elsewhere. */
  Carryout = 'CARRYOUT',
  /** Food service for events and large groups. */
  CateringCarryout = 'CATERING_CARRYOUT',
  /** Delivered to the customer location. */
  Delivery = 'DELIVERY',
  /** Eaten in the restaurant where it is ordered. */
  DineIn = 'DINE_IN',
  /** The customer retrieves their order from the store drive thru. */
  DriveThru = 'DRIVE_THRU'
}

/** A requirement that defines the dining occasions the promotion is valid for (i.e. dine in, delivery, etc). */
export type DiningOccasionRequirement = {
  __typename?: 'DiningOccasionRequirement';
  /** A list of valid occasions. */
  occasions: Array<DiningOccasion>;
};

/**
 * Missing DiningOccasionRequirement is causing a PromotionNotApplied Warning.
 * Prompt customer to switch to an occasion supported by the promotion, or
 * remove the promotion from the cart.
 */
export type DiningOccasionRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'DiningOccasionRequirementNotMet';
  message: Scalars['String']['output'];
  occasions: Array<DiningOccasion>;
};

/** Discounts the cheapest selection by a given percent. Corresponds to 'DISCOUNT_CHEAPEST_SELECTION_PERCENT_OFF'. */
export type DiscountCheapestSelectionPercentOff = {
  __typename?: 'DiscountCheapestSelectionPercentOff';
  /** The percent of the selection price that should be discounted. */
  percent: Scalars['PositiveFloat']['output'];
};

/** Discounts the cheapest selection to a given fixed amount. Corresponds to 'DISCOUNT_CHEAPEST_SELECTION_SET_FIXED'. */
export type DiscountCheapestSelectionSetFixed = {
  __typename?: 'DiscountCheapestSelectionSetFixed';
  /** The fixed amount that the selection price should be discounted to. */
  fixedAmount: Money;
};

/**
 * The effect distribution config allows the user to specify how the discount should be handled at the order level effect.
 * If discountDistributionConfig is set to AGGREGATE, the discount is applied off the cart subtotal.
 * If discountDistributionConfig is set to DISTRIBUTE, the discount will be distributed among line items.
 */
export enum DiscountDistribution {
  /** The discount will be applied to the cart subtotal. */
  Aggregate = 'AGGREGATE',
  /** Distribute the discount across all line items in Cart */
  Distribute = 'DISTRIBUTE'
}

export type Distance = {
  __typename?: 'Distance';
  unit: DistanceUnit;
  value: Scalars['Float']['output'];
};

export type DistanceInput = {
  unit: DistanceUnit;
  value: Scalars['Float']['input'];
};

export enum DistanceUnit {
  Km = 'KM',
  Mi = 'MI'
}

/** A recipient of a donation. */
export type DonationBeneficiary = {
  __typename?: 'DonationBeneficiary';
  /** Flag indicating if this beneficiary is accepting donations. If false, a store will not be able to accept donations, regardless of the store-level configuration. */
  acceptingDonations: Scalars['Boolean']['output'];
  /** The customer-facing display name of the beneficiary. */
  displayName?: Maybe<Scalars['String']['output']>;
  /** The platform-generated globally unique identifier. */
  donationBeneficiaryId: Scalars['UUID']['output'];
  /** Internal name of the donation beneficiary. This must be unique across the organization. */
  internalName: Scalars['String']['output'];
  /** The maximum donation that can be made to the beneficiary. */
  maximumDonation?: Maybe<Money>;
  /** The minimum donation that can be made to the beneficiary. */
  minimumDonation?: Maybe<Money>;
};

/**
 * The selected donation beneficiary is not supported by the store.
 * Prompt Customer to select a different donation beneficiary supported by the store.
 */
export type DonationBeneficiaryNotSupportedByStore = OrderabilityConflict & {
  __typename?: 'DonationBeneficiaryNotSupportedByStore';
  donationBeneficiary: DonationBeneficiary;
  message: Scalars['String']['output'];
};

/** Type representing the customer will pickup using the drive thru window. */
export type DriveThruHandoffMode = CartHandoffMode & {
  __typename?: 'DriveThruHandoffMode';
  /** Mode to handoff the order */
  mode: HandoffMode;
};

/** DuplicateExternalOrderSubmissionError to handle duplicate external order submissions */
export type DuplicateExternalOrderSubmissionError = Error & {
  __typename?: 'DuplicateExternalOrderSubmissionError';
  /** Provided idempotencyKey */
  idempotencyKey?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Message for DuplicateExternalOrderSubmissionError */
  message: Scalars['String']['output'];
  /** Original OrderSubmission */
  originalOrderSubmission: OrderSubmission;
};

/** DuplicateInStoreOrderSubmissionError to handle duplicate instore order submissions */
export type DuplicateInStoreOrderSubmissionError = Error & {
  __typename?: 'DuplicateInStoreOrderSubmissionError';
  /** The IdempotencyKey provided in the request */
  idempotencyKey?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Message for DuplicateInStoreOrderSubmissionError */
  message: Scalars['String']['output'];
  /** The original instore order that was already submitted with idempotency key in the request */
  originalOrder: InStoreOrder;
};

/** Indicates that two or more metafields with same namespace and key were attempted to be added */
export type DuplicateMetafieldInputError = Error & {
  __typename?: 'DuplicateMetafieldInputError';
  /** Message describing the error */
  message: Scalars['String']['output'];
};

/** DuplicateOrderSubmissionError to handle duplicate order submissions */
export type DuplicateOrderSubmissionError = Error & {
  __typename?: 'DuplicateOrderSubmissionError';
  /** Provided idempotencyKey */
  idempotencyKey?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Message for DuplicateOrderSubmissionError */
  message: Scalars['String']['output'];
  /** Original OrderSubmission */
  originalOrderSubmission: OrderSubmission;
};

/** Another request is currently being processed for the same customer and operation */
export type DuplicatePaymentOperationError = Error & {
  __typename?: 'DuplicatePaymentOperationError';
  message: Scalars['String']['output'];
};

/**
 * The Effect mode selector allows the user to specify how the promotion should handle a list of multiple effects.
 * If the effects mode is set to ALL, ALL of the effects will apply to the cart, if the effects mode is set to ONE,
 * only ONE of the given effects will be applied to the cart, whichever one happens to be match first.
 */
export enum EffectsModeSelector {
  /** ALL of the effects will apply to the cart */
  All = 'ALL',
  /** ONE of the given effects will be applied to the cart */
  One = 'ONE'
}

export type EmailAlreadyInUseError = Error & {
  __typename?: 'EmailAlreadyInUseError';
  customerId: Scalars['UUID']['output'];
  message: Scalars['String']['output'];
};

/** A config for the item presence requirement that defines the pricing rules for a group of items. */
export enum EqualOrLesserPriceConfig {
  /** EQUAL_OR_LESSER_PRICED_ITEMS */
  EqualOrLesserPricedItems = 'EQUAL_OR_LESSER_PRICED_ITEMS',
  /** EQUAL_PRICED_ITEMS */
  EqualPricedItems = 'EQUAL_PRICED_ITEMS',
  /** LESSER_PRICED_ITEMS */
  LesserPricedItems = 'LESSER_PRICED_ITEMS'
}

/** Interface for errors. All error types must implement this interface. */
export type Error = {
  /** A message describing the error. */
  message: Scalars['String']['output'];
};

/** Bundle item that should not be included in the subtotal requirement calculation. */
export type ExcludedBundleSubtotal = {
  __typename?: 'ExcludedBundleSubtotal';
  /** The bundle item that will be excluded from the subtotal calculation. */
  item: PromotedItem;
  /** The type of price the exclusion should target (i.e. price with modifiers or bundle price). */
  priceTarget: PromotedBundleLineItemPriceTarget;
  /** The quantity of this bundle to be excluded. */
  quantity: Scalars['PositiveInt']['output'];
};

/** Item that should not be included in the subtotal requirement calculation. */
export type ExcludedItemSubtotal = {
  __typename?: 'ExcludedItemSubtotal';
  /** The promoted item. */
  item: PromotedItem;
  /** The type of price the exclusion should target (i.e. base price or base price with modifiers). */
  priceTarget: PromotedProductLineItemPriceTarget;
  /** Quantity of that item to be excluded. */
  quantity: Scalars['PositiveInt']['output'];
};

/** Extension information */
export type ExtensionInformation = {
  __typename?: 'ExtensionInformation';
  /** RP set this extension to request that the browser tells the rp whether the credential is resident/discoverable after registration; processed by the user agent only. */
  credProps: Scalars['Boolean']['output'];
};

/** ExternalOrder that has been applied. */
export type ExternalOrder = {
  __typename?: 'ExternalOrder';
  /** Items that appear below the line items in a receipt, ie. Fee, subtotals etc */
  belowLineItems: OrderBelowLineItems;
  /** Optional external order brand data */
  brandData?: Maybe<OrderBrandData>;
  /** Cancellation date of an external order */
  canceledAt?: Maybe<Scalars['DateTime']['output']>;
  /** The SalesChannel the external Order was placed via */
  channel: SalesChannel;
  /** Whether a request was received to begin preparing the food */
  commitRequested: Scalars['Boolean']['output'];
  /** Optional 3rd party non unique customer-facing alphanumeric order number. This field is used for display purposes only. */
  externalOrderNumber?: Maybe<Scalars['ExternalID']['output']>;
  /** 3rd Party promotions for the external Order. */
  externalPromotions: Array<ExternalPromotion>;
  /** The handoff mode associated with the order */
  handoffMode?: Maybe<OrderHandoffMode>;
  /** Non unique customer-facing alphanumeric order number provided by the POS or brands that can be associated with the order. This field is used for display purposes only. */
  inStoreOrderNumber?: Maybe<Scalars['ExternalID']['output']>;
  /** Represent products added to an external order */
  lineItems: Array<OrderLineItem>;
  /** Metafield associated with this external order */
  metafield?: Maybe<Metafield>;
  /** Metafields associated with this external order */
  metafields: MetafieldConnection;
  /** Describe the event of the external order */
  occasion: DiningOccasion;
  /** Unique ID for the external order */
  orderId: Scalars['UUID']['output'];
  /** A human-friendly identifier for the external order. Not necessarily unique */
  orderNumber: Scalars['String']['output'];
  /** Contains storeNumber and timezone */
  orderStore?: Maybe<ExternalOrderStore>;
  /** The time the external order was placed */
  orderTime: Scalars['DateTime']['output'];
  /** The Type of the Order */
  orderType: OrderType;
  /** The payment details associated with the external order */
  payments: Array<ExternalOrderPayment>;
  /** The approximate time the external order would get to the customer */
  promisedTime: Scalars['DateTime']['output'];
  /** Customer details */
  recipient: OrderRecipient;
  /** The time the customer requested to receive their food */
  requestedTime?: Maybe<Scalars['DateTime']['output']>;
  /** Determine at which stage an external order is at */
  status: OrderStatus;
  /** Reason the external order is in a specific state */
  statusReason?: Maybe<Scalars['String']['output']>;
  /** Reason code for why the order is in a specific state */
  statusReasonCode?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The total amount of an external order */
  total: Money;
};


/** ExternalOrder that has been applied. */
export type ExternalOrderMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** ExternalOrder that has been applied. */
export type ExternalOrderMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Sparse Bundle data */
export type ExternalOrderBundle = {
  __typename?: 'ExternalOrderBundle';
  /** Custom metafields for the external order bundle */
  allMetafields: Array<Metafield>;
  /** The brand-specified code for this bundle */
  bundleCode: Scalars['ExternalID']['output'];
  /** Bundle name */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of bundle */
  price: Money;
};

/** A external order bundle choice */
export type ExternalOrderBundleChoice = {
  __typename?: 'ExternalOrderBundleChoice';
  /**
   * The price of the choice
   * @deprecated Use allocatedPrices
   */
  allocatedPrice?: Maybe<Money>;
  /** The price of the choice */
  allocatedPrices?: Maybe<Array<Money>>;
  /** BundleChoice code */
  choiceCode: Scalars['ExternalID']['output'];
  /** Bundle choice name */
  name?: Maybe<Scalars['String']['output']>;
  /** The selected variants */
  variants?: Maybe<Array<ExternalOrderBundleChoiceVariant>>;
};

/** A external order bundle choice variant */
export type ExternalOrderBundleChoiceVariant = {
  __typename?: 'ExternalOrderBundleChoiceVariant';
  /** The base price of the choice variant. */
  upcharge: Money;
  /** The selected variant */
  variant: ExternalOrderVariant;
};

/** External Order Bundle Product Line Item instance */
export type ExternalOrderBundleLineItem = OrderLineItem & {
  __typename?: 'ExternalOrderBundleLineItem';
  /** Metadata on the bundle line item instance */
  allMetafields: Array<Metafield>;
  /** Product arranged, set up and prepared to fit a specific customer use needs */
  configuredBundle: ExternalOrderConfiguredBundle;
  /** External promotions associated to a lineItem */
  externalPromotions: Array<ExternalOrderLineItemLevelPromotion>;
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** Product name */
  name: Scalars['String']['output'];
  /** A monetary value in a specific currency */
  originalPrice: Money;
  /** Line Item price */
  price: Money;
  /**
   * Promotions associated to a lineItem
   * @deprecated replaced by externalPromotions
   */
  promotions: Array<OrderLineItemPromotion>;
  /** LineItem quantity */
  quantity: Scalars['Int']['output'];
  /** Special Instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** A selected bundle configuration */
export type ExternalOrderConfiguredBundle = {
  __typename?: 'ExternalOrderConfiguredBundle';
  /** Custom metafields for external order configured bundle */
  allMetafields: Array<Metafield>;
  /** The associated Bundle */
  bundle: ExternalOrderBundle;
  /** The configured bundle choices */
  configuredChoices?: Maybe<Array<ExternalOrderConfiguredChoice>>;
};

/** A external order configured choice */
export type ExternalOrderConfiguredChoice = {
  __typename?: 'ExternalOrderConfiguredChoice';
  /** The upcharge attributable to the choice variant only (choice upcharge or variant price, excluding modifiers) */
  basePrice?: Maybe<Money>;
  /** The choice associated with this configuration */
  choice: ExternalOrderBundleChoice;
  /** The product arranged, set up and prepared to fit a specific customer use needs */
  configuredProduct: ExternalOrderConfiguredProduct;
  /**
   * For Deal-Based Pricing Modes: how much the upcharge was reduced.
   * For SINGLE SELECTION deals, discount amount is applied to a selectedQuantity of 1.
   * This will be null for bundles with FIXED pricing mode
   */
  discountAmount?: Maybe<Money>;
  /** How many of this choice configuration the customer is ordering. */
  selectedQuantity?: Maybe<Scalars['PositiveInt']['output']>;
  /** The total upcharge for this choice configuration, including modifiers, deal-based discounts, and selectedQuantity */
  totalUpcharge?: Maybe<Money>;
  /** The upcharge attributable to the choice */
  upcharge?: Maybe<Money>;
  /**
   * The variant upcharge
   * @deprecated Will be replaced by basePrice
   */
  variantUpcharge: Money;
};

/** The selected configuration for the product */
export type ExternalOrderConfiguredProduct = {
  __typename?: 'ExternalOrderConfiguredProduct';
  /** The name of the product */
  name?: Maybe<Scalars['String']['output']>;
  /** The associated `Product` entity */
  product: ExternalOrderProduct;
  /** The selected modifiers */
  selectedModifiers: Array<ExternalOrderSelectedSlot>;
  /** The selected variant */
  variant: ExternalOrderVariant;
};

/** An applied order-level external promotion. */
export type ExternalOrderLevelPromotion = ExternalPromotion & {
  __typename?: 'ExternalOrderLevelPromotion';
  /**
   * The code used to redeem this promotion, if applicable.
   * @deprecated Will be replaced by redemptionCode
   */
  code?: Maybe<Scalars['String']['output']>;
  /** The promotion description. */
  description?: Maybe<Scalars['String']['output']>;
  /** The name of the promotion. */
  name?: Maybe<Scalars['String']['output']>;
  /** The total promotion amount. */
  promotionAmount: Money;
  /** The code used to redeem this promotion, if applicable. */
  redemptionCode?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** An applied item-level external promotion. */
export type ExternalOrderLineItemLevelPromotion = ExternalPromotion & {
  __typename?: 'ExternalOrderLineItemLevelPromotion';
  /**
   * The code used to redeem this promotion, if applicable.
   * @deprecated Will be replaced by redemptionCode
   */
  code?: Maybe<Scalars['String']['output']>;
  /** The promotion description. */
  description?: Maybe<Scalars['String']['output']>;
  /** The lineItem ID. */
  lineItemId: Scalars['UUID']['output'];
  /** The name of the promotion. */
  name?: Maybe<Scalars['String']['output']>;
  /** The total promotion amount. */
  promotionAmount: Money;
  /** The code used to redeem this promotion, if applicable. */
  redemptionCode?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** An option type */
export type ExternalOrderOptionType = {
  __typename?: 'ExternalOrderOptionType';
  /** Option type name */
  name?: Maybe<Scalars['String']['output']>;
  /** The OptionType ID */
  optionTypeCode: Scalars['ExternalID']['output'];
};

/** An option value */
export type ExternalOrderOptionValue = {
  __typename?: 'ExternalOrderOptionValue';
  /** The name of the option value */
  name?: Maybe<Scalars['String']['output']>;
  /**
   * Option type
   * @deprecated ExternalOrderVariant.selectedOptionValues allows to query the OptionType that is in relation to the OptionValue being queried for. Use ExternalOrderVariant.selectedOptionValues.optionType instead
   */
  option: ExternalOrderOptionType;
  /** Option value code */
  optionValueCode: Scalars['ExternalID']['output'];
};

/** Payment details data type */
export type ExternalOrderPayment = {
  __typename?: 'ExternalOrderPayment';
  /** Amount associated with this payment in the external order. */
  amount?: Maybe<Money>;
  /** The type of payment method used. */
  paymentMethodType?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** External order product data */
export type ExternalOrderProduct = {
  __typename?: 'ExternalOrderProduct';
  /** Custom metafields for the external order product */
  allMetafields: Array<Metafield>;
  /** Brand tags */
  brandTags: Array<Scalars['String']['output']>;
  /** External order product name */
  name?: Maybe<Scalars['String']['output']>;
  /** The product's brand-specified code */
  productCode: Scalars['ExternalID']['output'];
};

/** External order Product Line Item instance */
export type ExternalOrderProductLineItem = OrderLineItem & {
  __typename?: 'ExternalOrderProductLineItem';
  /** Metadata on the product line item instance */
  allMetafields: Array<Metafield>;
  /** Product arranged, set up and prepared to fit a specific customer use needs */
  configuredProduct: ExternalOrderConfiguredProduct;
  /** External promotions associated to a lineItem */
  externalPromotions: Array<ExternalOrderLineItemLevelPromotion>;
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** Product name */
  name: Scalars['String']['output'];
  /** A monetary value in a specific currency */
  originalPrice: Money;
  /** Line Item price */
  price: Money;
  /**
   * Promotions associated to a lineItem
   * @deprecated replaced by externalPromotions
   */
  promotions: Array<OrderLineItemPromotion>;
  /** LineItem quantity */
  quantity: Scalars['Int']['output'];
  /** Special Instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** A selected modifier */
export type ExternalOrderSelectedModifier = {
  __typename?: 'ExternalOrderSelectedModifier';
  /** Custom metafields for the external order selected modifier */
  allMetafields: Array<Metafield>;
  /** External order selected modifier code */
  modifierCode: Scalars['ExternalID']['output'];
  /** External order selected modifier name */
  name?: Maybe<Scalars['String']['output']>;
  /** External order selected modifier weight */
  weight: ExternalOrderSelectedModifierWeight;
};

/** A selected modifier weight */
export type ExternalOrderSelectedModifierWeight = {
  __typename?: 'ExternalOrderSelectedModifierWeight';
  /** Custom metafields for the external order selected modifier weight */
  allMetafields: Array<Metafield>;
  /** External order selected modifier weight code */
  modifierWeightCode: Scalars['ExternalID']['output'];
  /** External order selected modifier weight name */
  name?: Maybe<Scalars['String']['output']>;
  /** External order selected modifier weight price */
  price?: Maybe<Money>;
  /** External order selected modifier weight value */
  value?: Maybe<Scalars['NonNegativeFloat']['output']>;
};

/** A selected option value for a variant option */
export type ExternalOrderSelectedOptionValue = {
  __typename?: 'ExternalOrderSelectedOptionValue';
  /** The option type */
  optionType: ExternalOrderOptionType;
  /** The selected value */
  optionValue: ExternalOrderOptionValue;
};

/** A selected slot */
export type ExternalOrderSelectedSlot = {
  __typename?: 'ExternalOrderSelectedSlot';
  /** External order selected slot modifiers */
  modifiers: Array<ExternalOrderSelectedModifier>;
  /** External order selected slot name */
  name?: Maybe<Scalars['String']['output']>;
  /** External order selected slot code */
  slotCode: Scalars['ExternalID']['output'];
  /** External order selected slot upcharge */
  upcharge?: Maybe<Money>;
};

/** Sparse information about a store */
export type ExternalOrderStore = {
  __typename?: 'ExternalOrderStore';
  /** The store's brand-specified ID */
  storeNumber: Scalars['ExternalID']['output'];
  /** The timezone the store is located in */
  timezone?: Maybe<Scalars['Timezone']['output']>;
};

/** A configured product variant */
export type ExternalOrderVariant = {
  __typename?: 'ExternalOrderVariant';
  /** Custom metafields for the external order variant */
  allMetafields: Array<Metafield>;
  /** Default modifiers */
  defaultModifiers?: Maybe<Array<ExternalOrderSelectedSlot>>;
  /** External order variant name */
  name?: Maybe<Scalars['String']['output']>;
  /** External order variant price */
  price?: Maybe<Money>;
  /** Selected option values */
  selectedOptionValues: Array<ExternalOrderSelectedOptionValue>;
  /**
   * External order variant selected options
   * @deprecated Use selectedOptionValues
   */
  selectedOptions: Array<ExternalOrderOptionValue>;
  /** External order variant code */
  variantCode: Scalars['ExternalID']['output'];
};

/** An external promotion that was applied to the order. */
export type ExternalPromotion = {
  /**
   * The code used to redeem this promotion, if applicable.
   * @deprecated Will be replaced by redemptionCode
   */
  code?: Maybe<Scalars['String']['output']>;
  /** The promotion description. */
  description?: Maybe<Scalars['String']['output']>;
  /** The name of the promotion. */
  name?: Maybe<Scalars['String']['output']>;
  /** The total promotion amount. */
  promotionAmount: Money;
  /** The code used to redeem this promotion, if applicable. */
  redemptionCode?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** Extra order tip. */
export type ExtraOrderTip = {
  __typename?: 'ExtraOrderTip';
  /** The tip amount. */
  amount: Money;
};

export type FacebookLoginMethod = {
  __typename?: 'FacebookLoginMethod';
  facebookId: Scalars['String']['output'];
};

/** Represents a favorite bundle */
export type FavoriteBundle = FavoriteItem & {
  __typename?: 'FavoriteBundle';
  /** Details about the favorite bundle */
  configuredBundle: FavoriteConfiguredBundle;
  /** Unique identifier of a customer favorite bundle */
  favoriteItemId: Scalars['UUID']['output'];
  /** Alternate text for the image representing the favorite bundle */
  imageAltText?: Maybe<Scalars['String']['output']>;
  /** URL to an image representing the favorite bundle */
  imageUrl?: Maybe<Scalars['String']['output']>;
  /** Display name of a customer favorite bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** Special instructions associated with the bundle */
  specialInstructions?: Maybe<Scalars['String']['output']>;
  /** The date and time when the favorite was updated */
  updatedAt: Scalars['DateTime']['output'];
};

/** Represents a bundle and its quantity in a line item */
export type FavoriteBundleLineItem = {
  __typename?: 'FavoriteBundleLineItem';
  /** Details about the chosen bundle */
  configuredBundle: FavoriteConfiguredBundle;
  /** The selected quantity */
  quantity: Scalars['PositiveInt']['output'];
  /** Special instructions associated with the bundle */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** Input representing a bundle line item in a favorite order */
export type FavoriteBundleLineItemInput = {
  /** Details about the chosen bundle */
  configuredBundle: FavoriteConfiguredBundleInput;
  /** The selected quantity */
  quantity: Scalars['PositiveInt']['input'];
  /** Special instructions associated with the bundle */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** Details about a favorite bundle */
export type FavoriteConfiguredBundle = {
  __typename?: 'FavoriteConfiguredBundle';
  /** The brand-provided, stable identifier for the bundle */
  bundleCode: Scalars['ExternalID']['output'];
  /** A long description of the bundle */
  bundleDescription?: Maybe<Scalars['String']['output']>;
  /** The display name of the bundle */
  bundleName?: Maybe<Scalars['String']['output']>;
  /** The selected choices a customer made for this bundle */
  configuredChoices: Array<FavoriteConfiguredChoice>;
};

/** Details about a favorite bundle to be saved */
export type FavoriteConfiguredBundleInput = {
  /** The brand-provided, stable identifier for the bundle */
  bundleCode: Scalars['ExternalID']['input'];
  /** A long description of the bundle */
  bundleDescription?: InputMaybe<Scalars['String']['input']>;
  /** The display name of the bundle */
  bundleName?: InputMaybe<Scalars['String']['input']>;
  /** The selected choices a customer made for this bundle */
  configuredChoices: Array<FavoriteConfiguredChoiceInput>;
};

/** The choices made by a customer for a bundle */
export type FavoriteConfiguredChoice = {
  __typename?: 'FavoriteConfiguredChoice';
  /** The brand-provided, stable identifier for the bundle choice */
  choiceCode: Scalars['ExternalID']['output'];
  /** The display name of the bundle choice */
  choiceName?: Maybe<Scalars['String']['output']>;
  /** Details about the chosen product */
  configuredProduct: FavoriteConfiguredProduct;
  /** The selected quantity */
  selectedQuantity?: Maybe<Scalars['PositiveInt']['output']>;
  /** Special instructions associated with the bundle choice */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** The choices made by a customer for a bundle to be saved */
export type FavoriteConfiguredChoiceInput = {
  /** The brand-provided, stable identifier for the bundle choice */
  choiceCode: Scalars['ExternalID']['input'];
  /** The display name of the bundle choice */
  choiceName?: InputMaybe<Scalars['String']['input']>;
  /** Details about the chosen product */
  configuredProduct: FavoriteConfiguredProductInput;
  /** The selected quantity */
  selectedQuantity?: InputMaybe<Scalars['PositiveInt']['input']>;
  /** Special instructions associated with the bundle choice */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** Details about a favorite product */
export type FavoriteConfiguredProduct = {
  __typename?: 'FavoriteConfiguredProduct';
  /** The brand-provided, stable identifier for the product */
  productCode: Scalars['ExternalID']['output'];
  /** A long description of the product */
  productDescription?: Maybe<Scalars['String']['output']>;
  /** The display name of the product */
  productName?: Maybe<Scalars['String']['output']>;
  /** The list of modifiers selected for the variant */
  selectedModifiers: Array<FavoriteSelectedModifier>;
  /** The brand-provided, stable identifier for the product variant */
  variantCode: Scalars['ExternalID']['output'];
  /** The display name of the product variant */
  variantName?: Maybe<Scalars['String']['output']>;
};

/** Details about a favorite product to be saved */
export type FavoriteConfiguredProductInput = {
  /** The brand-provided, stable identifier for the product */
  productCode: Scalars['ExternalID']['input'];
  /** A long description of the product */
  productDescription?: InputMaybe<Scalars['String']['input']>;
  /** The display name of the product */
  productName?: InputMaybe<Scalars['String']['input']>;
  /** The list of modifiers selected for the variant */
  selectedModifiers: Array<FavoriteSelectedModifierInput>;
  /** The brand-provided, stable identifier for the product variant */
  variantCode: Scalars['ExternalID']['input'];
  /** The display name of the product variant */
  variantName?: InputMaybe<Scalars['String']['input']>;
};

/** Represents one of a customer's favorite items */
export type FavoriteItem = {
  /** Unique identifier of a customer favorite item */
  favoriteItemId: Scalars['UUID']['output'];
  /** Alternate text for the image representing the favorite item */
  imageAltText?: Maybe<Scalars['String']['output']>;
  /** URL to an image representing the favorite item */
  imageUrl?: Maybe<Scalars['String']['output']>;
  /** Display name of a customer favorite item */
  name?: Maybe<Scalars['String']['output']>;
  /** Special instructions associated with the item */
  specialInstructions?: Maybe<Scalars['String']['output']>;
  /** The date and time when the favorite was updated */
  updatedAt: Scalars['DateTime']['output'];
};

/** Represents connection type for paginated favorite items */
export type FavoriteItemConnection = {
  __typename?: 'FavoriteItemConnection';
  /** A list of edges. */
  edges: Array<FavoriteItemEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** Represents favorite item page */
export type FavoriteItemEdge = {
  __typename?: 'FavoriteItemEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: FavoriteItem;
};

/** Response when a favorite item cannot be added because the input is not valid */
export type FavoriteItemInvalidInputError = Error & {
  __typename?: 'FavoriteItemInvalidInputError';
  /** Error message */
  message: Scalars['String']['output'];
};

/** Response when a favorite item cannot be added because the limit would be exceeded */
export type FavoriteItemLimitReachedError = Error & {
  __typename?: 'FavoriteItemLimitReachedError';
  /** The limit of favorite items allowed by a brand */
  limit: Scalars['PositiveInt']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Response when a favorite item cannot be found */
export type FavoriteItemNotFoundError = Error & {
  __typename?: 'FavoriteItemNotFoundError';
  /** The favorite item's ID */
  favoriteItemId: Scalars['UUID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Optional sort criteria for favorite items. Only one must be specified. */
export type FavoriteItemOrderByInput = {
  /** The order in which to sort by favorite item name */
  name?: InputMaybe<Sort>;
  /** The order in which to sort by update date */
  updatedAt?: InputMaybe<Sort>;
};

/** Represents a favorite order */
export type FavoriteOrder = {
  __typename?: 'FavoriteOrder';
  /** The list of bundle line items in the favorite order */
  bundles: Array<FavoriteBundleLineItem>;
  /** Unique identifier of a customer favorite order */
  favoriteOrderId: Scalars['UUID']['output'];
  /** Display name of a customer favorite order */
  name?: Maybe<Scalars['String']['output']>;
  /** The platform orderId that brand may associate with the favorite order */
  orderId?: Maybe<Scalars['UUID']['output']>;
  /** The list of product line items in the favorite order */
  products: Array<FavoriteProductLineItem>;
  /** The date and time when the favorite was updated */
  updatedAt: Scalars['DateTime']['output'];
};

/** Represents connection type for paginated favorite orders */
export type FavoriteOrderConnection = {
  __typename?: 'FavoriteOrderConnection';
  /** A list of edges. */
  edges: Array<FavoriteOrderEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** Represents favorite order page */
export type FavoriteOrderEdge = {
  __typename?: 'FavoriteOrderEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The order at the end of the edge. */
  node: FavoriteOrder;
};

/** Response when a favorite order cannot be added because the limit would be exceeded */
export type FavoriteOrderLimitReachedError = Error & {
  __typename?: 'FavoriteOrderLimitReachedError';
  /** The limit of favorite orders allowed by a brand */
  limit: Scalars['PositiveInt']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Response when a favorite order cannot be found */
export type FavoriteOrderNotFoundError = Error & {
  __typename?: 'FavoriteOrderNotFoundError';
  /** The favorite order's ID */
  favoriteOrderId: Scalars['UUID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Optional sort criteria for favorite orders. Only one must be specified. */
export type FavoriteOrderOrderByInput = {
  /** The order in which to sort by favorite order name */
  name?: InputMaybe<Sort>;
  /** The order in which to sort by update date */
  updatedAt?: InputMaybe<Sort>;
};

/** Represents a favorite product */
export type FavoriteProduct = FavoriteItem & {
  __typename?: 'FavoriteProduct';
  /** Details about the favorite product */
  configuredProduct: FavoriteConfiguredProduct;
  /** Unique identifier of a customer favorite product */
  favoriteItemId: Scalars['UUID']['output'];
  /** Alternate text for the image representing the favorite product */
  imageAltText?: Maybe<Scalars['String']['output']>;
  /** URL to an image representing the favorite product */
  imageUrl?: Maybe<Scalars['String']['output']>;
  /** Display name of a customer favorite product */
  name?: Maybe<Scalars['String']['output']>;
  /** Special instructions associated with the product */
  specialInstructions?: Maybe<Scalars['String']['output']>;
  /** The date and time when the favorite was updated */
  updatedAt: Scalars['DateTime']['output'];
};

/** Represents a product and its quantity in a line item */
export type FavoriteProductLineItem = {
  __typename?: 'FavoriteProductLineItem';
  /** Details about the chosen product */
  configuredProduct: FavoriteConfiguredProduct;
  /** The selected quantity */
  quantity: Scalars['PositiveInt']['output'];
  /** Special instructions associated with the product */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** Input representing a product line item in a favorite order */
export type FavoriteProductLineItemInput = {
  /** Details about the chosen product */
  configuredProduct: FavoriteConfiguredProductInput;
  /** The selected quantity */
  quantity: Scalars['PositiveInt']['input'];
  /** Special instructions associated with the product */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** A selected modification to a product variant */
export type FavoriteSelectedModifier = {
  __typename?: 'FavoriteSelectedModifier';
  /** The brand-provided, stable identifier for the product modifier */
  modifierCode: Scalars['ExternalID']['output'];
  /** The display name of the product modifier */
  modifierName?: Maybe<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the product modifier weight */
  modifierWeightCode: Scalars['ExternalID']['output'];
  /** The display name of the product modifier weight */
  modifierWeightName?: Maybe<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the modifier slot */
  slotCode: Scalars['ExternalID']['output'];
  /** The display name of the modifier slot */
  slotName?: Maybe<Scalars['String']['output']>;
};

/** A selected modification to a product variant to be saved */
export type FavoriteSelectedModifierInput = {
  /** The brand-provided, stable identifier for the product modifier */
  modifierCode: Scalars['ExternalID']['input'];
  /** The display name of the product modifier */
  modifierName?: InputMaybe<Scalars['String']['input']>;
  /** The brand-provided, stable identifier for the product modifier weight */
  modifierWeightCode: Scalars['ExternalID']['input'];
  /** The display name of the product modifier weight */
  modifierWeightName?: InputMaybe<Scalars['String']['input']>;
  /** The brand-provided, stable identifier for the modifier slot */
  slotCode: Scalars['ExternalID']['input'];
  /** The display name of the modifier slot */
  slotName?: InputMaybe<Scalars['String']['input']>;
};

/** Represents one of a customer's favorite stores */
export type FavoriteStore = {
  __typename?: 'FavoriteStore';
  /** Unique identifier of a customer favorite store */
  favoriteStoreId: Scalars['UUID']['output'];
  /** Display name of a customer favorite store */
  name?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The favorite store */
  store?: Maybe<Store>;
};

/** Response when a duplicate favorite store was attempted to be added */
export type FavoriteStoreAlreadyExistsError = Error & {
  __typename?: 'FavoriteStoreAlreadyExistsError';
  /** Error message */
  message: Scalars['String']['output'];
  /** Store number of existing store */
  storeNumber: Scalars['ExternalID']['output'];
};

/** Represents connection type for paginated favorite stores */
export type FavoriteStoreConnection = {
  __typename?: 'FavoriteStoreConnection';
  /** A list of edges. */
  edges: Array<FavoriteStoreEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** Represents favorite store page */
export type FavoriteStoreEdge = {
  __typename?: 'FavoriteStoreEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node: FavoriteStore;
};

/** Response when a favorite store cannot be added because the limit would be exceeded */
export type FavoriteStoreLimitReachedError = Error & {
  __typename?: 'FavoriteStoreLimitReachedError';
  /** The limit of favorite stores allowed by a brand */
  limit: Scalars['PositiveInt']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Response when a favorite store cannot be found */
export type FavoriteStoreNotFoundError = Error & {
  __typename?: 'FavoriteStoreNotFoundError';
  /** The favorite store's ID */
  favoriteStoreId: Scalars['UUID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/**
 * The fee being targeted by the override is no longer in the cart.
 * Prompt Customer to remove the fee override from the cart.
 */
export type FeeOverrideTargetNotInCart = OrderabilityConflict & {
  __typename?: 'FeeOverrideTargetNotInCart';
  message: Scalars['String']['output'];
  type: FeeType;
};

/** Fee Type */
export enum FeeType {
  /** Fee for delivery */
  DeliveryFee = 'DELIVERY_FEE',
  /** Fee imposed by the government */
  RegulatoryFee = 'REGULATORY_FEE',
  /** Fee collected to pay for product or service being purchased */
  ServiceFee = 'SERVICE_FEE'
}

/** A pricing effect that sets the item price to a fixed amount. */
export type FixedPricePromotion = {
  __typename?: 'FixedPricePromotion';
  /** The amount to set the price of the item to. */
  amount: Money;
};

/** The input type for forcing resolving a pending authorization associated to a session */
export type ForcePendingAuthorizationResolutionInput = {
  /** The identifier of the authorization */
  authorizationId?: InputMaybe<Scalars['UUID']['input']>;
};

/** A union of the possible responses from forcing resolving a pending payment authorization */
export type ForcePendingAuthorizationResolutionResponse = DuplicatePaymentOperationError | ForcePendingAuthorizationResolutionSuccess | PaymentSessionNotFoundError | PendingAuthorizationNotFoundError | UnsupportedPaymentProcessorOperationError;

/** A successful forced resolution of a pending authorization */
export type ForcePendingAuthorizationResolutionSuccess = {
  __typename?: 'ForcePendingAuthorizationResolutionSuccess';
  /** The identifier of the authorization */
  authorizationId: Scalars['UUID']['output'];
  /** The order identifier associated to the pending authorization */
  orderId: Scalars['UUID']['output'];
  /**
   * Identifier for the payment session
   * @deprecated use authorizationId
   */
  sessionId?: Maybe<Scalars['ID']['output']>;
};

export type FullCartBundleLineItemInput = {
  configuredBundle: ConfiguredBundleInput;
  quantity?: Scalars['PositiveInt']['input'];
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

export type FullCartProductLineItemInput = {
  configuredProduct: ConfiguredProductInput;
  quantity?: Scalars['PositiveInt']['input'];
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** A union type representing both full and redacted order types */
export type FullOrRedactedOrder = CustomerOrder | CustomerRedactedOrder | ExternalOrder | LegacyOrder | LegacyRedactedOrder;

/** Must provide a future date for the delivery time. */
export type FutureTimeExpectedError = Error & {
  __typename?: 'FutureTimeExpectedError';
  message: Scalars['String']['output'];
};

/** Union of all supported GeoJSON geometric structures */
export type GeoJsonGeometry = GeoJsonPolygon;

/** A GeoJSON inspired input structure to hold any geometry but one and only one at the time. */
export type GeoJsonGeometryInput = {
  /** The coordinate being represented. Must be in this order [longitude,latitude] */
  polygon: GeoJsonPolygonInput;
};

/** GeoJSON Geometry Types */
export enum GeoJsonGeometryType {
  /** A geometric input type used to represent a point in accordance of RFC-7946. */
  Point = 'POINT',
  /** A geometric input type used to represent a polygon according to GeoJSON RFC-7946. */
  Polygon = 'POLYGON'
}

/** GeoJSON Point Object */
export type GeoJsonPoint = {
  __typename?: 'GeoJSONPoint';
  /** The coordinate being represented. Must be in this order [longitude,latitude] */
  coordinates: Array<Scalars['Float']['output']>;
};

/** A GeoJSON input type used to represent a point in accordance of RFC-7946. */
export type GeoJsonPointInput = {
  /** The coordinate being represented. Must be in this order [longitude,latitude] */
  coordinates: Array<Scalars['Float']['input']>;
};

/** GeoJSON Polygon */
export type GeoJsonPolygon = {
  __typename?: 'GeoJSONPolygon';
  coordinates: Array<Array<Array<Scalars['Float']['output']>>>;
  /** The type of GeoJSON geometry being represented. */
  type: GeoJsonGeometryType;
};

/**
 * A geometric input type used to represent a polygon according to GeoJSON RFC-7946.
 *
 * The first element in the array represents the exterior ring.
 * Any subsequent elements represent interior rings (or holes).
 *
 * Please refer to GeoJSON RFC: https://www.rfc-editor.org/rfc/rfc7946#section-3.1.6
 */
export type GeoJsonPolygonInput = {
  coordinates: Array<Array<Array<Scalars['Float']['input']>>>;
  /** The type of GeoJSON geometry being represented. */
  type: GeoJsonGeometryType;
};

/** A gift card balance */
export type GiftCardBalance = {
  __typename?: 'GiftCardBalance';
  /** The current balance amount and currency code */
  currentBalance?: Maybe<Money>;
};

/** A gift card purchase decline */
export type GiftCardPurchaseDeclineError = Error & {
  __typename?: 'GiftCardPurchaseDeclineError';
  /** The decline message */
  message: Scalars['String']['output'];
};

/** A successful gift card purchase */
export type GiftCardPurchaseSuccess = {
  __typename?: 'GiftCardPurchaseSuccess';
  /** Gift card details */
  paymentMethod: SavedGiftCard;
};

/** Incomplete profile of a guest user who had not completed registration */
export type GuestProfile = {
  __typename?: 'GuestProfile';
  /** Date of birth */
  birthday?: Maybe<Birthday>;
  /** Created at */
  createdAt: Scalars['DateTime']['output'];
  /** Email */
  email?: Maybe<Scalars['EmailAddress']['output']>;
  /** Date of last email verification */
  emailLastVerifiedAt?: Maybe<Scalars['DateTime']['output']>;
  /** First name */
  firstName?: Maybe<Scalars['String']['output']>;
  /** Gender information if provided for the customer */
  gender?: Maybe<CustomerGender>;
  /** Last name */
  lastName?: Maybe<Scalars['String']['output']>;
  /** Marital status if provided by the customer */
  maritalStatus?: Maybe<CustomerMaritalStatus>;
  /** Metafields */
  metafields: MetafieldConnection;
  /** Phone */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** Date of last phone verification */
  phoneLastVerifiedAt?: Maybe<Scalars['DateTime']['output']>;
  /** ClientId that will be used for registration */
  registrationClientId?: Maybe<Scalars['String']['output']>;
};


/** Incomplete profile of a guest user who had not completed registration */
export type GuestProfileMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** The mode of handoff for an order. */
export enum HandoffMode {
  /** Mode for indicating contactless delivery. */
  ContactlessDelivery = 'CONTACTLESS_DELIVERY',
  /** Mode for indicating counter pickup. */
  CounterPickup = 'COUNTER_PICKUP',
  /** Mode for indicating curbside vehicle delivery. */
  CurbsideVehicle = 'CURBSIDE_VEHICLE',
  /** Mode for indicating drive-thru pickup. */
  DriveThru = 'DRIVE_THRU',
  /** Mode for indicating table service */
  TableService = 'TABLE_SERVICE'
}

/** Represents information about the metafields associated to the specified resource. */
export type HasMetafields = {
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
};


/** Represents information about the metafields associated to the specified resource. */
export type HasMetafieldsMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** Represents information about the metafields associated to the specified resource. */
export type HasMetafieldsMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Image */
export type Image = {
  __typename?: 'Image';
  /** Alt text for the image. */
  alt?: Maybe<Scalars['String']['output']>;
  /** An arbitrary label for the client to use to identify the image. */
  key?: Maybe<Scalars['String']['output']>;
  /** If this image is flagged as the primary image for its associated entity. */
  primary: Scalars['Boolean']['output'];
  /** An http(s) or data url for the image. */
  url: Scalars['URL']['output'];
};

export type ImageInput = {
  /** Alt text for the image */
  alt?: InputMaybe<Scalars['String']['input']>;
  /** An arbitrary label for the client to use */
  key?: InputMaybe<Scalars['String']['input']>;
  /** If this image is flagged as the primary image for its associated entity. */
  primary?: InputMaybe<Scalars['Boolean']['input']>;
  /** An http(s) or data url for the image */
  url: Scalars['URL']['input'];
};

/** InStoreOrder */
export type InStoreOrder = {
  __typename?: 'InStoreOrder';
  /** All non paginated private metafields for the order. */
  allPrivateMetafields: Array<Metafield>;
  /** Represent applied Loyalty of the order */
  appliedLoyalty: Array<LoyaltyOffer>;
  /** Loyalty metrics for the order. */
  authorizedLoyaltyMetrics?: Maybe<OrderAuthorizeLoyaltyMetrics>;
  /** Items that appear below the line items in a receipt. */
  belowLineItems?: Maybe<InStoreOrderBelowLineItems>;
  /** Cancellation date of an order */
  canceledAt?: Maybe<Scalars['DateTime']['output']>;
  /** Appropriate subset of in-store only sales channels to be restricted in order codebase */
  channel: SalesChannel;
  /** Additional specifications of how the customer would like to receive their order. */
  handoffMode?: Maybe<OrderHandoffMode>;
  /** Non unique customer-facing order id that can be associated with the order. */
  inStoreOrderId: Scalars['String']['output'];
  /** Non unique customer-facing alphanumeric order number provided by the POS or brands that can be associated with the order. This field is used for display purposes only. */
  inStoreOrderNumber?: Maybe<Scalars['ExternalID']['output']>;
  /** Instore promotions applied for an Order. */
  inStoreOrderPromotions: Array<InStoreOrderPromotion>;
  /** The order is in a cancelable state */
  isCancelable: Scalars['Boolean']['output'];
  /** Represent products and bundles added to an order */
  lineItems: Array<InStoreOrderLineItem>;
  /** Appropriate subset of in-store only dining occasions to be restricted in order codebase */
  occasion: DiningOccasion;
  /** AboveStore Order domain fields */
  orderId: Scalars['UUID']['output'];
  /** A human-friendly identifier for the order. Not necessarily unique */
  orderNumber: Scalars['String']['output'];
  /** Store information for the order including menu details. */
  orderStore?: Maybe<OrderStore>;
  /** The time the order was placed */
  orderTime: Scalars['DateTime']['output'];
  /** POS/Kiosk supplied fields */
  owner?: Maybe<Customer>;
  /**
   * Represent customer's payment instruments
   * @deprecated Will be replaced by paymentMethods
   */
  paymentMethod?: Maybe<InStoreOrderPaymentMethod>;
  /** Represent customer's payment instruments */
  paymentMethods: Array<InStoreOrderPayment>;
  /**
   * Contains information about the recipient.
   * This property is populated for guest customers based on the recipient details used when placing an order.
   */
  recipient?: Maybe<InStoreOrderRecipient>;
  /** Determine at which stage an order is at */
  status: InStoreOrderStatus;
  /** Reason the order is in a specific state */
  statusReason?: Maybe<Scalars['String']['output']>;
  /** Reason code for why the order is in a specific state */
  statusReasonCode?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The store's brand-specified ID */
  storeNumber: Scalars['ExternalID']['output'];
  /** The total amount of an order */
  total: Money;
};

/** The below-line item data for an order */
export type InStoreOrderBelowLineItems = {
  __typename?: 'InStoreOrderBelowLineItems';
  /** The total discount applied to the order */
  donations: Array<InStoreOrderDonation>;
  /** The fees applied to the order */
  fees: Array<InStoreOrderFee>;
  /** Subtotal before promotions */
  originalSubtotal?: Maybe<Money>;
  /** The sum total of the line items before taxes and fees and after discounts */
  subtotal: Money;
  /** The taxes applied to the order */
  taxes: Array<InStoreOrderTax>;
  /** Total tip added to the order */
  tip?: Maybe<Money>;
};

/** Order Bundle */
export type InStoreOrderBundle = {
  __typename?: 'InStoreOrderBundle';
  /** Bundle code */
  bundleCode?: Maybe<Scalars['String']['output']>;
  /** Description of the bundle */
  description?: Maybe<Scalars['String']['output']>;
  /** Name of the bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** Price of the bundle */
  price?: Maybe<Money>;
  /** Slug code of the bundle */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** Order Bundle choice */
export type InStoreOrderBundleChoice = {
  __typename?: 'InStoreOrderBundleChoice';
  /** Choice code */
  choiceCode?: Maybe<Scalars['String']['output']>;
  /** Name of the bundle choice */
  name?: Maybe<Scalars['String']['output']>;
};

/** Order Bundle Line Item instance */
export type InStoreOrderBundleLineItem = InStoreOrderLineItem & {
  __typename?: 'InStoreOrderBundleLineItem';
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** The name of the product or bundle. */
  name: Scalars['String']['output'];
  /** Order Configured Bundle */
  orderConfiguredBundle?: Maybe<InStoreOrderConfiguredBundle>;
  /** The price of the line item prior to promotions & overrides being applied. */
  originalPrice?: Maybe<Money>;
  /** The final price of the lineItem. */
  price: Money;
  /** LineItem quantity. */
  quantity: Scalars['Int']['output'];
  /** Special Instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** A cloud payment made toward an InStoreOrder. */
export type InStoreOrderCloudPayment = InStoreOrderPayment & {
  __typename?: 'InStoreOrderCloudPayment';
  /** The amount of the order covered by this payment method. */
  amount: Money;
  /** The authorization associated with the transaction. */
  authorization?: Maybe<PaymentAuthorization>;
};

/** The selected configuration for the bundle */
export type InStoreOrderConfiguredBundle = {
  __typename?: 'InStoreOrderConfiguredBundle';
  /** Selected bundle */
  orderBundle?: Maybe<InStoreOrderBundle>;
  /** The selected configuration for the choice */
  orderConfiguredChoices: Array<InStoreOrderConfiguredBundleChoice>;
};

/** The selected configuration for the bundle choice */
export type InStoreOrderConfiguredBundleChoice = {
  __typename?: 'InStoreOrderConfiguredBundleChoice';
  /** Bundle choice */
  orderChoice?: Maybe<InStoreOrderBundleChoice>;
  /** The selected configuration for the product */
  orderConfiguredProduct?: Maybe<InStoreOrderConfiguredProduct>;
  /** Selected quantity */
  selectedQuantity?: Maybe<Scalars['PositiveInt']['output']>;
  /** Special instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
  /** Total upcharge of hte bundle choice */
  totalUpcharge?: Maybe<Money>;
};

/** The selected configuration for the product */
export type InStoreOrderConfiguredProduct = {
  __typename?: 'InStoreOrderConfiguredProduct';
  /** The name of the product */
  name?: Maybe<Scalars['String']['output']>;
  /** Product data */
  orderProduct?: Maybe<InStoreOrderProduct>;
  /** Variant data */
  orderVariant?: Maybe<InStoreOrderProductVariant>;
  /** The selected modifiers */
  selectedModifiers: Array<InStoreOrderSelectedSlot>;
};

/** donation data for an instore order */
export type InStoreOrderDonation = {
  __typename?: 'InStoreOrderDonation';
  /** Donation amount */
  donationAmount: Money;
  /** Donation beneficiary identifier */
  donationBeneficiaryId: Scalars['UUID']['output'];
};

/** Fee data for an instore order */
export type InStoreOrderFee = {
  __typename?: 'InStoreOrderFee';
  /** Fee amount */
  amount: Money;
  /** Name of the fee applied */
  name?: Maybe<Scalars['String']['output']>;
  /** Fee type */
  type: FeeType;
};

/** An applied order-level InStore promotion. */
export type InStoreOrderLevelPromotion = InStoreOrderPromotion & {
  __typename?: 'InStoreOrderLevelPromotion';
  /** The promotion description. */
  description?: Maybe<Scalars['String']['output']>;
  /** The name of the promotion. */
  name?: Maybe<Scalars['String']['output']>;
  /** The total promotion amount. */
  promotionAmount: Money;
  /** The code used to redeem this promotion, if applicable. */
  redemptionCode?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The internal promotion code used for internal reporting. */
  reportingCode?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** A representation of an item in the instore order. */
export type InStoreOrderLineItem = {
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** The name of the product or bundle. */
  name: Scalars['String']['output'];
  /** The price of the line item prior to promotions & overrides being applied. */
  originalPrice?: Maybe<Money>;
  /** The final price of the lineItem. */
  price: Money;
  /** LineItem quantity. */
  quantity: Scalars['Int']['output'];
  /** Special Instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** An applied item-level InStore promotion. */
export type InStoreOrderLineItemLevelPromotion = InStoreOrderPromotion & {
  __typename?: 'InStoreOrderLineItemLevelPromotion';
  /** The promotion description. */
  description?: Maybe<Scalars['String']['output']>;
  /** The lineItem ID. */
  lineItemId: Scalars['UUID']['output'];
  /** The name of the promotion. */
  name?: Maybe<Scalars['String']['output']>;
  /** The total promotion amount. */
  promotionAmount: Money;
  /** The code used to redeem this promotion, if applicable. */
  redemptionCode?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The internal promotion code used for internal reporting. */
  reportingCode?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** A instore/non-cloud payment made toward an InStoreOrder. */
export type InStoreOrderNonCloudPayment = InStoreOrderPayment & {
  __typename?: 'InStoreOrderNonCloudPayment';
  /** The amount of the order covered by this payment method. */
  amount: Money;
  /** The type of payment method used. */
  paymentMethodType?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** A payment made toward an InStoreOrder. */
export type InStoreOrderPayment = {
  /** The amount of the order covered by this payment method. */
  amount: Money;
};

/** A payment made toward an InStoreOrder. */
export type InStoreOrderPaymentMethod = {
  __typename?: 'InStoreOrderPaymentMethod';
  /** The amount of the order covered by this payment method. */
  amount: Money;
  /** The authorization associated with the transaction. */
  authorization?: Maybe<PaymentAuthorization>;
  /** ID that can be associated with a payment method on the customers account. */
  paymentMethodId: Scalars['String']['output'];
};

/** Order Product */
export type InStoreOrderProduct = {
  __typename?: 'InStoreOrderProduct';
  /** Product description */
  description?: Maybe<Scalars['String']['output']>;
  /** Product name */
  name?: Maybe<Scalars['String']['output']>;
  /** The product's brand-specified code */
  productCode?: Maybe<Scalars['String']['output']>;
  /** Slug defined by the brand for this product */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** Order Product Line Item instance */
export type InStoreOrderProductLineItem = InStoreOrderLineItem & {
  __typename?: 'InStoreOrderProductLineItem';
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** The name of the product or bundle. */
  name: Scalars['String']['output'];
  /** Order Configured Product */
  orderConfiguredProduct?: Maybe<InStoreOrderConfiguredProduct>;
  /** The price of the line item prior to promotions & overrides being applied. */
  originalPrice?: Maybe<Money>;
  /** The final price of the lineItem. */
  price: Money;
  /** LineItem quantity. */
  quantity: Scalars['Int']['output'];
  /** Special Instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** Order product variant */
export type InStoreOrderProductVariant = {
  __typename?: 'InStoreOrderProductVariant';
  /** Variant name */
  name?: Maybe<Scalars['String']['output']>;
  /** Variant price */
  price?: Maybe<Money>;
  /** Slug defined by the brand for this variant */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The variant's brand-specified code */
  variantCode?: Maybe<Scalars['String']['output']>;
};

/** An InStore promotion that was applied to the order. */
export type InStoreOrderPromotion = {
  /** The promotion description. */
  description?: Maybe<Scalars['String']['output']>;
  /** The name of the promotion. */
  name?: Maybe<Scalars['String']['output']>;
  /** The total promotion amount. */
  promotionAmount: Money;
  /** The code used to redeem this promotion, if applicable. */
  redemptionCode?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The internal promotion code used for internal reporting. */
  reportingCode?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** Customer details */
export type InStoreOrderRecipient = {
  __typename?: 'InStoreOrderRecipient';
  /** Recipient email address */
  email?: Maybe<Scalars['EmailAddress']['output']>;
  /** The primary contact phone number for the customer. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
};

/** Order selected modifier */
export type InStoreOrderSelectedModifier = {
  __typename?: 'InStoreOrderSelectedModifier';
  /** The slot's brand-specified code */
  modifierCode?: Maybe<Scalars['String']['output']>;
  /** The customer-facing display name of the product modifier. */
  name?: Maybe<Scalars['String']['output']>;
  /** Modifiers for the slot */
  weight?: Maybe<InStoreOrderSelectedModifierWeight>;
};

/** Order selected modifier weight */
export type InStoreOrderSelectedModifierWeight = {
  __typename?: 'InStoreOrderSelectedModifierWeight';
  /** Modifier weight code */
  modifierWeightCode?: Maybe<Scalars['String']['output']>;
  /** Name of the weight */
  name?: Maybe<Scalars['String']['output']>;
  /** Price of the modifier weight */
  price?: Maybe<Money>;
  /** Selected weight */
  value?: Maybe<Scalars['NonNegativeFloat']['output']>;
};

/** Order selected slot */
export type InStoreOrderSelectedSlot = {
  __typename?: 'InStoreOrderSelectedSlot';
  /** Modifiers for the slot */
  modifiers: Array<InStoreOrderSelectedModifier>;
  /** Slot name */
  name?: Maybe<Scalars['String']['output']>;
  /** The slot's brand-specified code */
  slotCode?: Maybe<Scalars['String']['output']>;
  /** Variant price */
  upcharge?: Maybe<Money>;
};

export enum InStoreOrderStatus {
  /** When an Order is cancelled by the in-store terminal e.g. POS (a person initiates this) */
  Canceled = 'CANCELED',
  /** This is the end state for an order that is fulfilled. No further changes are allowed after this status. Only refunds can be issued */
  Closed = 'CLOSED',
  /** Order requires payment in-store because cloud payment authorization failed */
  Failed = 'FAILED',
  /** Intermediate state that will be burning and auto-earning loyalty offers/points. Once that has completed, it automatically advances to Closed */
  Fulfilled = 'FULFILLED',
  /** Order is placed and awaiting workflow activity */
  Pending = 'PENDING'
}

/** Tax data for an instore order */
export type InStoreOrderTax = {
  __typename?: 'InStoreOrderTax';
  /** Tax amount */
  amount: Money;
  /** Name of the tax applied */
  name?: Maybe<Scalars['String']['output']>;
};

export type InsufficientLoyaltyMetricsError = Error & {
  __typename?: 'InsufficientLoyaltyMetricsError';
  loyaltyRewardId: Scalars['ExternalID']['output'];
  message: Scalars['String']['output'];
};

/** Line item with an invalid bundle configuration */
export type InvalidBundleLineItem = CartLineItem & {
  __typename?: 'InvalidBundleLineItem';
  /** Brand Specific Data added to the line item */
  allMetafields: Array<Metafield>;
  /** The configuration of the bundle that the customer is ordering */
  configuredBundle: ConfiguredBundle;
  /** The ID of the line item */
  lineItemId: Scalars['UUID']['output'];
  /**
   * Loyalty Offers applied to the line item
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer next in Promotions array instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  /** The name of the product or bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the line item prior to promotions & overrides being applied */
  originalPrice: Money;
  /** The amount the customer owes for a lineItem, fee, or subtotal overrided directly by brands. */
  override?: Maybe<CartLineItemOverride>;
  /** The final price of the line item */
  price: Money;
  /** Promotion requirements using instances of this line item */
  promotionRequiredItems: Array<CartLineItemPromotionRequiredItem>;
  /** Promotions Applied to instances of the line item */
  promotions: Array<CartLineItemPromotion>;
  /** How many of this line item the customer is ordering */
  quantity: Scalars['Int']['output'];
  /** Instructions left by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** Indicates that input field addAddresses validation failed */
export type InvalidDefaultAddressError = Error & {
  __typename?: 'InvalidDefaultAddressError';
  /** Message describing the error */
  message: Scalars['String']['output'];
};

/** The phone number provided is invalid or missing. */
export type InvalidDeliveryPhoneNumberError = Error & {
  __typename?: 'InvalidDeliveryPhoneNumberError';
  /** The error message specific to invalid phone number. */
  message: Scalars['String']['output'];
  /** The invalid phone number. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
};

/** This error occurs when an attempt is made to modify the type of a cart line item (e.g., changing a PRODUCT to a BUNDLE or vice versa) */
export type InvalidLineItemTypeChangeError = Error & {
  __typename?: 'InvalidLineItemTypeChangeError';
  /** Line item id that cause the error */
  lineItemId: Scalars['UUID']['output'];
  /** An error message explaining why line item type cannot be changed */
  message: Scalars['String']['output'];
};

/** An error type representing a invalid order state transition. */
export type InvalidOrderTransitionError = Error & {
  __typename?: 'InvalidOrderTransitionError';
  /** The error message. */
  message: Scalars['String']['output'];
  /**
   * Associated order.
   * @deprecated Will be replaced by orderV2
   */
  order: CustomerOrder;
  /** Associated order. */
  orderV2: Order;
};

/** Details about the invalid payment method */
export type InvalidPaymentMethodDetails = {
  __typename?: 'InvalidPaymentMethodDetails';
  /** The amount to charge on the payment method, in minor units of the currency of the Cart */
  amount?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Payment token that doesn't satisfy current payment method type */
  paymentToken?: Maybe<Scalars['String']['output']>;
  /** The amount to charge on the payment method, in percent of Cart Total.  Must be less than or equal to 100 */
  percentOfTotal?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Type of payment method that is not valid */
  type: OrderPaymentMethodType;
};

/** An invalid product in the cart */
export type InvalidProductLineItem = CartLineItem & {
  __typename?: 'InvalidProductLineItem';
  /** Brand Specific Data added to the line item */
  allMetafields: Array<Metafield>;
  /** The configuration of the product that the customer is ordering */
  configuredProduct: ConfiguredProduct;
  /** The ID of the line item */
  lineItemId: Scalars['UUID']['output'];
  /**
   * Loyalty Offers applied to the line item
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer next in Promotions array instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  /** The name of the product or bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the line item prior to promotions & overrides being applied */
  originalPrice: Money;
  /** The amount the customer owes for a lineItem, fee, or subtotal overrided directly by brands. */
  override?: Maybe<CartLineItemOverride>;
  /** The final price of the line item */
  price: Money;
  /** Promotion requirements using instances of this line item */
  promotionRequiredItems: Array<CartLineItemPromotionRequiredItem>;
  /** Promotions Applied to instances of the line item */
  promotions: Array<CartLineItemPromotion>;
  /** How many of this line item the customer is ordering */
  quantity: Scalars['Int']['output'];
  /** Instructions left by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** Represents an error in input for verifyPasskeySetup mutation */
export type InvalidVerifyPasskeySetupInputError = Error & {
  __typename?: 'InvalidVerifyPasskeySetupInputError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

/** An event and the corresponding cache invalidation configuration. */
export type InvalidateCacheEventInput = {
  /** The event fields that map to the provided query arguments. */
  data?: InputMaybe<Array<Scalars['String']['input']>>;
  /** The name of the event that should trigger a cache invalidation rule for this query. */
  name: Scalars['String']['input'];
};

/** A mutation and the corresponding cache invalidation configuration. */
export type InvalidateCacheMutationInput = {
  /** The mutation arguments to map to query arguments. */
  arguments?: InputMaybe<Array<Scalars['String']['input']>>;
  /** The name of the mutation that should trigger a cache invalidation rule for this query. */
  name: Scalars['String']['input'];
};

/** The availability schedule for a menu item. */
export type ItemAvailability = {
  __typename?: 'ItemAvailability';
  /** The dayparts that make up the availability for the item. */
  dayparts: Array<Daypart>;
  /** The availability schedule for the item. This includes both static timeframes and any generated from dayparts. If the schedule is empty, the item is considered orderable whenever the associated menu is available. */
  schedule: Array<OccasionTimeFrame>;
};

/** A requirement that defines what items need to be excluded from the order. */
export type ItemExclusionRequirement = {
  __typename?: 'ItemExclusionRequirement';
  /** The excluded item. */
  item: PromotedItem;
};

/**
 * Promotion is not satisfied due to an excluded item being in the cart.
 * Prompt customer to switch to remove the excluded item.
 */
export type ItemExclusionRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'ItemExclusionRequirementNotMet';
  /** The excluded item that's in the cart. */
  item?: Maybe<CartPromotedItem>;
  /**
   * The lineItem that contains the excluded.
   * This will be null until Promotions returns the excluded item to Cart
   */
  lineItemId?: Maybe<Scalars['UUID']['output']>;
  message: Scalars['String']['output'];
};

/** A promotion effect that is applied to a singular item. */
export type ItemLevelPromotionEffect = {
  __typename?: 'ItemLevelPromotionEffect';
  /** Lowest priced item config */
  applyDiscountToLowestPricedItem: Scalars['Boolean']['output'];
  /** The effect identifier. */
  effectId: Scalars['UUID']['output'];
  /** The items that should be excluded from this item level effect. */
  excludedItems: Array<PromotedItem>;
  /**
   * The list of options filters that will be excluded for this effect.
   * For example, if excluding a specific crust type, the crust option type filter would be listed here with all possible crust types that are not allowed by this requirement.
   * These filters are cumulative, so if you want to exclude a specific crust type AND a specific size, both filters must be listed here.
   */
  excludedOptionFilters?: Maybe<Array<PromotedProductOptionFilter>>;
  /** The item the promotion applies to. */
  items: Array<PromotedItem>;
  /** How many instances of the item should receive the effect? If not present, all instances are affected. */
  maxQuantityAffected?: Maybe<Scalars['PositiveInt']['output']>;
  /**
   * The list of options filters that will be validated for this effect.
   * For example, if filtering to a specific crust type, the crust option type filter would be listed here with all possible crust types that only allow this effect.
   * These filters are cumulative, so if you want to filter to a specific crust type AND a specific size, both filters must be listed here.
   */
  optionFilters?: Maybe<Array<PromotedProductOptionFilter>>;
  /** The effect the promotion has on the item's price. */
  pricingEffect: ItemLevelPromotionPricingEffect;
  /** Indicates whether the effect targets all items in the cart. */
  targetAllItems: Scalars['Boolean']['output'];
};

/** The possible types of pricing effects a Promotion may have at the item level. */
export type ItemLevelPromotionPricingEffect = AmountOffPromotion | FixedPricePromotion | PercentOffPromotion | VariableAmountOffPromotion | VariableFixedPricePromotion | VariablePercentOffPromotion;

/** A requirement that defines what items need to be present in the order. */
export type ItemPresenceRequirement = {
  __typename?: 'ItemPresenceRequirement';
  /** The equal or lesser price config. */
  equalOrLesserPriceConfig?: Maybe<EqualOrLesserPriceConfig>;
  /**
   * The list of options filters that will be excluded for this requirement.
   * For example, if excluding a specific crust type, the crust option type filter would be listed here with all possible crust types that are not allowed by this requirement.
   * These filters are cumulative, so if you want to exclude a specific crust type AND a specific size, both filters must be listed here.
   */
  excludedOptionFilters?: Maybe<Array<PromotedProductOptionFilter>>;
  /** The required item. */
  items: Array<PromotedItem>;
  /** The minimum quantity of the item needed to meet the requirement. */
  minimumQuantity: Scalars['PositiveInt']['output'];
  /**
   * The list of options filters that will be validated for this requirement.
   * For example, if filtering to a specific crust type, the crust option type filter would be listed here with all possible crust types that only allow this requirement.
   * These filters are cumulative, so if you want to filter to a specific crust type AND a specific size, both filters must be listed here.
   */
  optionFilters?: Maybe<Array<PromotedProductOptionFilter>>;
};

/**
 * Promotion is not satisfied due to a required item not being present
 * in the cart. Prompt customer to add the missing item to the cart,
 * or remove the promotion from the cart.
 */
export type ItemPresenceRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'ItemPresenceRequirementNotMet';
  /** A list of missing items */
  items: Array<CartPromotedItem>;
  /** Message provides details on why the promotion was not applied. */
  message: Scalars['String']['output'];
  /** Minimum quantity of required items */
  minimumQuantity: Scalars['PositiveInt']['output'];
  /** A list of modifiers that are required but missing from specific items. */
  missingModifiersOnItems: Array<CartMissingModifiersOnItem>;
};

/** A requirement that defines the minimum number of items that must be in the order. */
export type ItemQuantityRequirement = {
  __typename?: 'ItemQuantityRequirement';
  /** The minimum number of items required. */
  minimumTotalItems: Scalars['PositiveInt']['output'];
};

/**
 * Promotion is not satisfied due to not meeting the required item quantity in
 * the cart. Prompt customer to add items to or remove the promotion from the cart.
 */
export type ItemQuantityRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'ItemQuantityRequirementNotMet';
  message: Scalars['String']['output'];
  minimumTotalItems: Scalars['PositiveInt']['output'];
};

/** Item Tax */
export type ItemTax = {
  __typename?: 'ItemTax';
  /** The tax item amount */
  amount: Scalars['Float']['output'];
  /** The tax item Id */
  itemId: Scalars['ID']['output'];
  /** The tax item type */
  type: TaxType;
};

/** The visibility schedule for a menu item. */
export type ItemVisibility = {
  __typename?: 'ItemVisibility';
  /** The dayparts that make up the visibility for the item. */
  dayparts: Array<Daypart>;
};

export type LegacyBase = {
  __typename?: 'LegacyBase';
  base_id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
};

export type LegacyBaseMatchRecord = {
  __typename?: 'LegacyBaseMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyBaseProductInstance = {
  __typename?: 'LegacyBaseProductInstance';
  /** Unique ID of the base of the product */
  base_id: Scalars['String']['output'];
  /** Unique ID of the class of the product */
  class_id: Scalars['String']['output'];
  /** The list of modifiers for a product to be added to the cart */
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /** ID of the  product to be added to the cart */
  product_id: Scalars['String']['output'];
  /** Unique ID of the size of the product */
  size_id: Scalars['String']['output'];
};

export type LegacyBenefit = {
  __typename?: 'LegacyBenefit';
  /** An array of match records that match products. When match records are used on bundles this indicates the primary constituent product of the bundle. */
  base_match_records: Array<Maybe<LegacyBenefitBaseMatchRecord>>;
  /** An array of match records that match the secondary constituents of a bundle. i.e matches products other than the "base product" of the bundle */
  bundle_match_records: Array<Maybe<LegacyBenefitBundleMatchRecord>>;
  /** An array of match records that match both products and modifiers, and do so with higher priority than "normal" product or modifier records. These match records are typically only used in edge cases scenarios that require a particularly high priority match. */
  literal_match_records: Array<Maybe<LegacyBenefitLiteralMatchRecord>>;
  /** An array of match records that match product Modifiers */
  modifier_match_records: Array<Maybe<LegacyBenefitModifierMatchRecord>>;
};

export type LegacyBenefitBaseMatchRecord = {
  __typename?: 'LegacyBenefitBaseMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
  type: LegacyBenefitTypeEnum;
  /** An integer “value” that is used in conjunction with the benefit type. For example, 100 here and PERCENTAGE would mean 100% off. */
  value: Scalars['Int']['output'];
};

export type LegacyBenefitBundleMatchRecord = {
  __typename?: 'LegacyBenefitBundleMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The id of the ProductMatchGroup that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisifed if the bundle being matched has a constituent that is part of the specified ProductMatchGroup. */
  product_size_product_match_group_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  type: LegacyBenefitTypeEnum;
  /** An integer “value” that is used in conjunction with the benefit type. For example, 100 here and PERCENTAGE would mean 100% off. */
  value: Scalars['Int']['output'];
};

export type LegacyBenefitLiteralMatchRecord = {
  __typename?: 'LegacyBenefitLiteralMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** Flags that this a literal match record. Will always be true. */
  literal: Scalars['Boolean']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
  type: LegacyBenefitTypeEnum;
  /** An integer “value” that is used in conjunction with the benefit type. For example, 100 here and PERCENTAGE would mean 100% off. */
  value: Scalars['Int']['output'];
};

export type LegacyBenefitModifierMatchRecord = {
  __typename?: 'LegacyBenefitModifierMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of of the Modifiers that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if a stand-alone product or bundle constituent with one of those Modifiers exists. */
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
  type: LegacyBenefitTypeEnum;
  /** An integer “value” that is used in conjunction with the benefit type. For example, 100 here and PERCENTAGE would mean 100% off. */
  value: Scalars['Int']['output'];
};

export enum LegacyBenefitTypeEnum {
  Amount = 'AMOUNT',
  Fixed = 'FIXED',
  Percentage = 'PERCENTAGE'
}

export type LegacyBundleProduct = {
  __typename?: 'LegacyBundleProduct';
  base_id?: Maybe<Scalars['String']['output']>;
  cart_product_id?: Maybe<Scalars['String']['output']>;
  class_id?: Maybe<Scalars['String']['output']>;
  is_bundle?: Maybe<Scalars['Boolean']['output']>;
  modifiers?: Maybe<Array<Maybe<LegacyIncludedModifier>>>;
  price?: Maybe<Scalars['Int']['output']>;
  price_before_benefits?: Maybe<Scalars['Int']['output']>;
  product_id?: Maybe<Scalars['String']['output']>;
  product_match_group_id?: Maybe<Scalars['String']['output']>;
  size_id?: Maybe<Scalars['String']['output']>;
  special_instructions?: Maybe<Scalars['String']['output']>;
};

export type LegacyBundleProductMatchGroup = {
  __typename?: 'LegacyBundleProductMatchGroup';
  /** The order in which product selections are traversed */
  display_order: Scalars['Int']['output'];
  /** Whether the product is required */
  is_optional: Scalars['Boolean']['output'];
  /** How many times this selection can repeat (occurrences > 1 are optional - to require them repeat the group) */
  max_occurrences: Scalars['Int']['output'];
  min_occurrences: Scalars['Int']['output'];
  product?: Maybe<LegacySoloProduct>;
  product_match_group?: Maybe<LegacyProductMatchGroup>;
  /** ID of the match group */
  product_match_group_id: Scalars['String']['output'];
  product_size_product_match_group_id: Scalars['String']['output'];
};

export type LegacyCartProduct = {
  __typename?: 'LegacyCartProduct';
  base_id?: Maybe<Scalars['String']['output']>;
  bundle_products?: Maybe<Array<Maybe<LegacyCartProductConstituent>>>;
  class_id?: Maybe<Scalars['String']['output']>;
  is_bundle?: Maybe<Scalars['Boolean']['output']>;
  modifiers?: Maybe<Array<Maybe<LegacyIncludedModifier>>>;
  product_id?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['Int']['output']>;
  size_id?: Maybe<Scalars['String']['output']>;
  special_instructions?: Maybe<Scalars['String']['output']>;
};

export type LegacyCartProductConstituent = {
  __typename?: 'LegacyCartProductConstituent';
  base_id?: Maybe<Scalars['String']['output']>;
  class_id?: Maybe<Scalars['String']['output']>;
  is_bundle?: Maybe<Scalars['Boolean']['output']>;
  modifiers?: Maybe<Array<Maybe<LegacyIncludedModifier>>>;
  product_id?: Maybe<Scalars['String']['output']>;
  product_match_group_id?: Maybe<Scalars['String']['output']>;
  size_id?: Maybe<Scalars['String']['output']>;
  special_instructions?: Maybe<Scalars['String']['output']>;
};

export type LegacyCartValidationConflict = {
  __typename?: 'LegacyCartValidationConflict';
  base_id?: Maybe<Scalars['String']['output']>;
  class_id?: Maybe<Scalars['String']['output']>;
  correlation_id?: Maybe<Scalars['String']['output']>;
  discount_id?: Maybe<Scalars['String']['output']>;
  error_key?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  modifier_id?: Maybe<Scalars['String']['output']>;
  product_id?: Maybe<Scalars['String']['output']>;
  size_id?: Maybe<Scalars['String']['output']>;
};

export type LegacyCartValidationError = {
  __typename?: 'LegacyCartValidationError';
  causes?: Maybe<Array<Maybe<LegacyCartValidationConflict>>>;
  correlation_id?: Maybe<Scalars['String']['output']>;
  error_key?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
};

export type LegacyCategoryProduct = {
  __typename?: 'LegacyCategoryProduct';
  /** ID of the class that the product belongs to */
  class_id: Scalars['String']['output'];
  /** Display order of a product in a category */
  display_order: Scalars['Int']['output'];
  /** Product ID */
  product_id: Scalars['String']['output'];
};

export enum LegacyCreditCardGatewaysEnum {
  AuthorizeNet = 'AUTHORIZE_NET',
  Visacheckout = 'VISACHECKOUT',
  WorldpayExpress = 'WORLDPAY_EXPRESS',
  WorldpayMercury = 'WORLDPAY_MERCURY'
}

export type LegacyCustomer = {
  __typename?: 'LegacyCustomer';
  coppa_agreement?: Maybe<Scalars['Boolean']['output']>;
  delivery_address?: Maybe<LegacyDeliveryAddress>;
  delivery_instructions?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  first_name?: Maybe<Scalars['String']['output']>;
  last_name?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  phone_extension?: Maybe<Scalars['String']['output']>;
  verified_age_gate?: Maybe<Scalars['Boolean']['output']>;
};

export type LegacyDeliveryAddress = {
  __typename?: 'LegacyDeliveryAddress';
  address1?: Maybe<Scalars['String']['output']>;
  address2?: Maybe<Scalars['String']['output']>;
  address3?: Maybe<Scalars['String']['output']>;
  address4?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  company?: Maybe<Scalars['String']['output']>;
  postal_code?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
};

export type LegacyDeliveryAddressInput = {
  address1?: InputMaybe<Scalars['String']['input']>;
  address2?: InputMaybe<Scalars['String']['input']>;
  address3?: InputMaybe<Scalars['String']['input']>;
  address4?: InputMaybe<Scalars['String']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  postal_code?: InputMaybe<Scalars['String']['input']>;
  state?: InputMaybe<Scalars['String']['input']>;
};

export type LegacyDeliveryError = {
  __typename?: 'LegacyDeliveryError';
  error_code: Scalars['String']['output'];
  error_key: Scalars['String']['output'];
  message: Scalars['String']['output'];
  request_id: Scalars['String']['output'];
};

export type LegacyDeliveryInfo = {
  __typename?: 'LegacyDeliveryInfo';
  currency: Scalars['String']['output'];
  delivery_id: Scalars['UUID']['output'];
  estimated_delivery_time: Scalars['DateTime']['output'];
  estimated_pickup_time: Scalars['DateTime']['output'];
  fee: Scalars['Int']['output'];
  order_id: Scalars['UUID']['output'];
  tracking_url: Scalars['String']['output'];
};

export type LegacyDeliveryResponse = LegacyDeliveryError | LegacyDeliveryInfo;

export type LegacyDeliveryZone = {
  __typename?: 'LegacyDeliveryZone';
  /** ID for the delivery zone */
  delivery_zone_id: Scalars['Int']['output'];
  /** Name of the delivery zone */
  name: Scalars['String']['output'];
  /** Polygon of the delivery zone */
  polygon: LegacyPolygon;
  /** Weight of the delivery zone */
  weight: Scalars['Int']['output'];
};

export type LegacyDiscount = {
  __typename?: 'LegacyDiscount';
  cart_discount_id?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  discount_id?: Maybe<Scalars['String']['output']>;
  discount_value?: Maybe<Scalars['Int']['output']>;
  is_order_level?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
  promotion_code?: Maybe<Scalars['String']['output']>;
  promotion_id?: Maybe<Scalars['String']['output']>;
};

export type LegacyDiscountProduct = {
  __typename?: 'LegacyDiscountProduct';
  /** A “benefit” is an augmentation of a price. Benefits are used by the pricing engine to determine the final discounted price of the items. They are represented essentially as a Match Value Assignment where the “value” is an object describing the augmentation. */
  benefits: Array<Maybe<LegacyBenefit>>;
  /** The discount product’s primary/unique ID. */
  discount_product_id?: Maybe<Scalars['String']['output']>;
  /** Use discount_product_id. Previously: The discount product’s primary/unique ID. */
  discount_product_match_group_id: Scalars['String']['output'];
  /** Use discount_product_id. */
  discount_product_uuid: Scalars['String']['output'];
  /** The order in which the discount products (steps) are traversed. */
  display_order: Scalars['Int']['output'];
  exclusion_product_match_group_id?: Maybe<Scalars['String']['output']>;
  /** Whether the discount product (step) is optional or required. */
  is_optional: Scalars['Boolean']['output'];
  /** How many times this discount product (step) can repeat (occurrences > 1 are optional - to require them repeat the group). */
  max_occurrences: Scalars['Int']['output'];
  min_occurrences: Scalars['Int']['output'];
  /** The discount product’s name. */
  name: Scalars['String']['output'];
  /** The product match group (PMG) ID that defines which products are allowed to be used in this discount product (step). For example, for a free chicken sandwich discount, this PMG would only match a chicken sandwich product. */
  product_match_group_id: Scalars['String']['output'];
};

export type LegacyFee = {
  __typename?: 'LegacyFee';
  amount?: Maybe<Scalars['Int']['output']>;
  cart_fee_id?: Maybe<Scalars['UUID']['output']>;
  fee_id?: Maybe<LegacyFeeIdEnum>;
  name?: Maybe<Scalars['String']['output']>;
};

export enum LegacyFeeIdEnum {
  DeliveryFee = 'delivery_fee',
  DeliveryTip = 'delivery_tip',
  ServiceCharge = 'service_charge'
}

export type LegacyFullDiscount = {
  __typename?: 'LegacyFullDiscount';
  /** A longer description for the discount. */
  description?: Maybe<Scalars['String']['output']>;
  /** The discount’s primary/unique ID. */
  discount_id: Scalars['String']['output'];
  /** Contains all of the 'products' this discount applies to. */
  discount_products: Array<Maybe<LegacyDiscountProduct>>;
  /** Use discount_id. */
  discount_uuid?: Maybe<Scalars['String']['output']>;
  /** Indicates the placement in the display order on a page. */
  display_order: Scalars['Int']['output'];
  /** Price to display to the customer for the discount. */
  display_price?: Maybe<Scalars['String']['output']>;
  /** The path to the product image. */
  image?: Maybe<Scalars['String']['output']>;
  /** Indicates whether a discount should be auto-applied. When true and a cart is created, this discount is added automatically to the cart. Whether this discount should be added to every cart upon creation; formerly was is_auto_apply. */
  is_auto_add_to_cart: Scalars['Boolean']['output'];
  /** Indicates whether the discount is combinable with other products; whether the discount can be redeemed alongside another discount. */
  is_combinable: Scalars['Boolean']['output'];
  /** Previously… Indicates whether the discount is part of a meal deal. It was used for Godfathers OLO deals view, true = it is a Value Deal, false = it is a coupon. */
  is_meal_deal: Scalars['Boolean']['output'];
  /** Indicates whether the discount is part of a loyalty program or a generic discount */
  is_offer: Scalars['Boolean']['output'];
  /** Indicates whether the discount is applied to the entire order. This could be combined with min_order. */
  is_order_level: Scalars['Boolean']['output'];
  /** Indicates whether the discount is comprised of a series of steps. If true, this discount will only apply to the products that the user selected with it. If false, the discount will look at the cart and determine what to apply to, recalculating each time the cart is modified. We could call this is_auto_apply instead. */
  is_walkthrough: Scalars['Boolean']['output'];
  /** Legal text applicable to the discount. */
  legal_text?: Maybe<Scalars['String']['output']>;
  /** A user-facing code that they could type into the site in order to add this discount. */
  marketing_code?: Maybe<Scalars['String']['output']>;
  /** Arbitrary metadata. */
  metadata: Scalars['JSON']['output'];
  /** The minimum dollar amount of the order for the discount to qualify. */
  min_order?: Maybe<Scalars['Int']['output']>;
  min_order_total_after_benefits?: Maybe<Scalars['Int']['output']>;
  /** The discount’s name. */
  name: Scalars['String']['output'];
  /** This should be handled by the promocodes service. Previously: Indicates whether the discount is available only for new users. Would only apply to new account holders. */
  new_users_only: Scalars['Boolean']['output'];
  /** Contains miscellaneous nutrition data. This explicitly has no structure for the strings contained within it and the strings can be formatted as desired. */
  nutrition_information?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  /** Identifying code for a POS. */
  pos_code?: Maybe<Scalars['String']['output']>;
  /** A string that represents who can redeem a discount */
  redeemable_by: LegacyRedeemableByEnum;
  /** Previously: Indicates whether the marketing code should be displayed to the customer. */
  show_marketing_code: Scalars['Boolean']['output'];
  /** Previously: Indicates whether the discount should be displayed on the site. Used to show/hide discounts in OLO. */
  show_on_web: Scalars['Boolean']['output'];
  /** The time period in which the discount is valid. */
  time_frames: Array<Maybe<LegacySparseOccasionTimeFrame>>;
  /** The number of times a discount can be applied to the order. */
  times_per_order?: Maybe<Scalars['Int']['output']>;
  /** This will be handled by the promocodes service. Previously: The number of total uses for a discount in an order. How many times the discount has been used. */
  total_uses: Scalars['Int']['output'];
};

/** A legacy menu represents the collection of entities available for purchase in the V1 menu format */
export type LegacyFullStoreMenu = {
  __typename?: 'LegacyFullStoreMenu';
  /** Available bases */
  bases: Array<LegacySoloBase>;
  /** Menu categories. A product can be associated with one or more categories. */
  categories: Array<LegacySoloCategory>;
  /** Available classes */
  classes: Array<LegacySoloClass>;
  /** The time this menu was uploaded to the store */
  created_at: Scalars['DateTime']['output'];
  /** Discounts available at a store, such as meal deals or coupons */
  discounts: Array<Maybe<LegacyFullDiscount>>;
  /** Master discounts available at the store */
  master_discounts: Array<Maybe<LegacyMasterDiscount>>;
  /** Match value assignments */
  match_value_assignments: Array<Maybe<LegacyMatchValueAssignments>>;
  /** Modifier groups */
  modifier_groups: Array<Maybe<LegacySoloModifierGroup>>;
  /** Modifiers */
  modifiers: Array<LegacySoloModifier>;
  /** Use menu.store.occasions */
  occasions: Array<Maybe<LegacySoloOccasion>>;
  /** Pricing */
  pricing: LegacyPricingRecords;
  /** Product match groups defined at the store */
  product_match_groups: Array<Maybe<LegacyProductMatchGroup>>;
  /** Products */
  products: Array<Maybe<LegacySoloProduct>>;
  /** A master list of all the regulatory (tax) tags for modifiers, products, etc. */
  regulatory_tags: LegacyRegulatoryTags;
  /** Modifier scales */
  scales: Array<LegacyScale>;
  /** Size of a product */
  sizes: Array<LegacySize>;
  /** Store */
  store: LegacyStore;
  /** Use menu.store.time_frames */
  time_frames: Array<Maybe<LegacyStoreTimeFrame>>;
};


/** A legacy menu represents the collection of entities available for purchase in the V1 menu format */
export type LegacyFullStoreMenuMatch_Value_AssignmentsArgs = {
  field?: InputMaybe<Scalars['String']['input']>;
  fields?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};


/** A legacy menu represents the collection of entities available for purchase in the V1 menu format */
export type LegacyFullStoreMenuProductsArgs = {
  category_id?: InputMaybe<Scalars['String']['input']>;
  in_category?: InputMaybe<Scalars['Boolean']['input']>;
  product_id?: InputMaybe<Scalars['String']['input']>;
  product_ids?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type LegacyIncludedModifier = {
  __typename?: 'LegacyIncludedModifier';
  modifier_id?: Maybe<Scalars['String']['output']>;
  quantities?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
};

export type LegacyLiteralMatchRecord = {
  __typename?: 'LegacyLiteralMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** Flags that this a literal match record. Will always be true. */
  literal: Scalars['Boolean']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyMasterDiscount = {
  __typename?: 'LegacyMasterDiscount';
  /** Master discount description */
  description?: Maybe<Scalars['String']['output']>;
  /** Price to display to the customer for the master discount */
  display_price?: Maybe<Scalars['String']['output']>;
  /** Image representing the master discount */
  image?: Maybe<Scalars['String']['output']>;
  /** Legal text applicable to a master discount */
  legal_text?: Maybe<Scalars['String']['output']>;
  /** Marketing code */
  marketing_code: Scalars['String']['output'];
  /** ID of the master discount */
  master_discount_id: Scalars['String']['output'];
  /** Master discount name */
  name: Scalars['String']['output'];
  /** Subdiscounts */
  subdiscounts: Array<Maybe<LegacySubdiscountsListItem>>;
};

export type LegacyMatchRecordConstituent = {
  __typename?: 'LegacyMatchRecordConstituent';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  constituent_base_id: Scalars['String']['output'];
  constituent_class_id: Scalars['String']['output'];
  constituent_product_id: Scalars['String']['output'];
  constituent_size_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The id of the ProductMatchGroup that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if the bundle being matched has a constituent that is part of the specified ProductMatchGroup. */
  product_match_group_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyMatchRecords = {
  __typename?: 'LegacyMatchRecords';
  /** An array of match records that match products. When match records are used on bundles this indicates the primary constituent product of the bundle. */
  base_match_records: Array<Maybe<LegacyBaseMatchRecord>>;
  /** An array of match records that match the secondary constituents of a bundle. i.e matches products other than the "base product" of the bundle */
  bundle_match_records: Array<Maybe<LegacyMatchRecordConstituent>>;
  /** An array of match records that match both products and modifiers, and do so with higher priority than "normal" product or modifier records. These match records are typically only used in edge cases scenarios that require a particularly high priority match. */
  literal_match_records: Array<Maybe<LegacyLiteralMatchRecord>>;
  /** An array of match records that match product Modifiers */
  modifier_match_records: Array<Maybe<LegacyModifiersMatchRecord>>;
};

export type LegacyMatchValueAssignments = {
  __typename?: 'LegacyMatchValueAssignments';
  /** The name of the MatchValueAssignment */
  field: Scalars['String']['output'];
  match_records: LegacyMatchValueAssignmentsMatchRecords;
};

export type LegacyMatchValueAssignmentsBaseMatchRecord = {
  __typename?: 'LegacyMatchValueAssignmentsBaseMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** Value of the MatchValueAssignment */
  match_value: Scalars['String']['output'];
  /** The MatchValueAssignment id */
  match_value_assignment_id: Scalars['String']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  store_id?: Maybe<Scalars['String']['output']>;
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyMatchValueAssignmentsBundleMatchRecord = {
  __typename?: 'LegacyMatchValueAssignmentsBundleMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  constituent_base_id: Scalars['String']['output'];
  constituent_class_id: Scalars['String']['output'];
  constituent_product_id: Scalars['String']['output'];
  constituent_size_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** Value of the MatchValueAssignment */
  match_value: Scalars['String']['output'];
  /** The MatchValueAssignment id */
  match_value_assignment_id: Scalars['String']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The id of the ProductMatchGroup that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if the bundle being matched has a constituent that is part of the specified ProductMatchGroup. */
  product_match_group_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  store_id?: Maybe<Scalars['String']['output']>;
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyMatchValueAssignmentsLiteralMatchRecord = {
  __typename?: 'LegacyMatchValueAssignmentsLiteralMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** Flags that this a literal match record. Will always be true. */
  literal: Scalars['Boolean']['output'];
  /** Value of the MatchValueAssignment */
  match_value: Scalars['String']['output'];
  /** The MatchValueAssignment id */
  match_value_assignment_id: Scalars['String']['output'];
  /** The id of of the Modifiers that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if a stand-alone product or bundle constituent with one of those Modifiers exists. */
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  store_id?: Maybe<Scalars['String']['output']>;
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyMatchValueAssignmentsMatchRecords = {
  __typename?: 'LegacyMatchValueAssignmentsMatchRecords';
  base_match_records: Array<Maybe<LegacyMatchValueAssignmentsBaseMatchRecord>>;
  bundle_match_records: Array<Maybe<LegacyMatchValueAssignmentsBundleMatchRecord>>;
  literal_match_records: Array<Maybe<LegacyMatchValueAssignmentsLiteralMatchRecord>>;
  modifier_match_records: Array<Maybe<LegacyMatchValueAssignmentsModifierMatchRecord>>;
};

export type LegacyMatchValueAssignmentsModifierMatchRecord = {
  __typename?: 'LegacyMatchValueAssignmentsModifierMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** Value of the MatchValueAssignment */
  match_value: Scalars['String']['output'];
  /** The MatchValueAssignment id */
  match_value_assignment_id: Scalars['String']['output'];
  /** The id of of the Modifiers that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if a stand-alone product or bundle constituent with one of those Modifiers exists. */
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  store_id?: Maybe<Scalars['String']['output']>;
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyMinMax = {
  max?: InputMaybe<Scalars['Int']['input']>;
  min?: InputMaybe<Scalars['Int']['input']>;
};

export type LegacyModifierConfigWithMetadata = {
  __typename?: 'LegacyModifierConfigWithMetadata';
  /** Indicates whether the modifier is unavailable */
  is_unavailable: Scalars['Boolean']['output'];
  /** Freeform JSON object providing supplemental type fields. */
  metadata: Scalars['JSON']['output'];
  modifier?: Maybe<LegacySoloModifier>;
  /** ID of the modifier */
  modifier_id: Scalars['String']['output'];
  /** List of quantities of modifiers */
  quantities: Array<Maybe<Scalars['Int']['output']>>;
  scale?: Maybe<LegacyScale>;
  /** The scale to use for the modifier */
  scale_id?: Maybe<Scalars['String']['output']>;
  /** The order in which modifiers should be added */
  stack_order?: Maybe<Scalars['Int']['output']>;
};

export type LegacyModifierGroupModifier = {
  __typename?: 'LegacyModifierGroupModifier';
  /** Placement of a modifier in the display order */
  display_order: Scalars['Int']['output'];
  modifier?: Maybe<LegacySoloModifier>;
  /** ID of the modifier */
  modifier_id: Scalars['String']['output'];
};

export type LegacyModifierQuantitiesCombo = {
  __typename?: 'LegacyModifierQuantitiesCombo';
  /** ID of the modifier */
  modifier_id: Scalars['String']['output'];
  /** List of quantities of modifiers */
  quantities: Array<Maybe<Scalars['Int']['output']>>;
};

export type LegacyModifiersMatchRecord = {
  __typename?: 'LegacyModifiersMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of of the Modifiers that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if a stand-alone product or bundle constituent with one of those Modifiers exists. */
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyOccasion = {
  __typename?: 'LegacyOccasion';
  occasion_id?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
};

export enum LegacyOccasionLocalizationMethodEnum {
  Distance = 'DISTANCE',
  Zone = 'ZONE'
}

export type LegacyOrder = {
  __typename?: 'LegacyOrder';
  cart_id?: Maybe<Scalars['String']['output']>;
  client_id?: Maybe<Scalars['String']['output']>;
  client_name?: Maybe<Scalars['String']['output']>;
  create_delivery_response?: Maybe<LegacyDeliveryResponse>;
  customer?: Maybe<LegacyCustomer>;
  customer_id?: Maybe<Scalars['String']['output']>;
  discounted_amount?: Maybe<Scalars['Int']['output']>;
  discounts?: Maybe<Array<Maybe<LegacyDiscount>>>;
  fees?: Maybe<Array<Maybe<LegacyFee>>>;
  gratuity?: Maybe<Scalars['Int']['output']>;
  is_age_gated?: Maybe<Scalars['Boolean']['output']>;
  is_future_order?: Maybe<Scalars['Boolean']['output']>;
  /** Wheher the order is for guest or registered customer */
  is_guest: Scalars['Boolean']['output'];
  is_test?: Maybe<Scalars['Boolean']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  occasion?: Maybe<LegacyOccasion>;
  order_id?: Maybe<Scalars['String']['output']>;
  order_number?: Maybe<Scalars['String']['output']>;
  order_time?: Maybe<Scalars['DateTime']['output']>;
  org_id?: Maybe<Scalars['String']['output']>;
  payments?: Maybe<Array<Maybe<LegacyPayment>>>;
  products?: Maybe<Array<Maybe<LegacyProduct>>>;
  promised_time?: Maybe<Scalars['DateTime']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  store?: Maybe<LegacyStoreData>;
  subtotal?: Maybe<Scalars['Int']['output']>;
  subtotal_before_benefits?: Maybe<Scalars['Int']['output']>;
  subtotal_before_order_level_benefits?: Maybe<Scalars['Int']['output']>;
  tax?: Maybe<Scalars['Int']['output']>;
  taxes?: Maybe<Array<Maybe<LegacyTaxItem>>>;
  taxes_by_group?: Maybe<Array<Maybe<LegacyTaxRuleGroupResult>>>;
  total?: Maybe<Scalars['Int']['output']>;
};

export type LegacyOrderCartProducts = {
  __typename?: 'LegacyOrderCartProducts';
  error_response?: Maybe<LegacyCartValidationError>;
  products?: Maybe<Array<Maybe<LegacyCartProduct>>>;
};

export type LegacyOrderPaymentRefund = {
  __typename?: 'LegacyOrderPaymentRefund';
  authorization_id?: Maybe<Scalars['String']['output']>;
  order_id?: Maybe<Scalars['String']['output']>;
  order_payment_id?: Maybe<Scalars['String']['output']>;
  order_payment_refund_id?: Maybe<Scalars['String']['output']>;
  order_refund_id?: Maybe<Scalars['String']['output']>;
  refund_amount?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type LegacyOrderRefund = {
  __typename?: 'LegacyOrderRefund';
  created_at?: Maybe<Scalars['Date']['output']>;
  fee?: Maybe<Scalars['Int']['output']>;
  food_and_beverages?: Maybe<Scalars['Int']['output']>;
  order_id?: Maybe<Scalars['String']['output']>;
  order_payment_refunds?: Maybe<Array<Maybe<LegacyOrderPaymentRefund>>>;
  order_refund_id?: Maybe<Scalars['String']['output']>;
  publish_status?: Maybe<Scalars['String']['output']>;
  refund_items?: Maybe<Array<Maybe<LegacyOrderRefundItem>>>;
  refund_purpose?: Maybe<LegacyRefundPurpose>;
  refund_reason?: Maybe<Scalars['String']['output']>;
  refund_type?: Maybe<Scalars['String']['output']>;
  tax?: Maybe<Scalars['Int']['output']>;
  total?: Maybe<Scalars['Int']['output']>;
};

export type LegacyOrderRefundItem = {
  __typename?: 'LegacyOrderRefundItem';
  bucket?: Maybe<Scalars['String']['output']>;
  meta?: Maybe<Scalars['JSON']['output']>;
  refund_amount?: Maybe<Scalars['Int']['output']>;
};

export type LegacyPayment = {
  __typename?: 'LegacyPayment';
  amount?: Maybe<Scalars['Int']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  order_payment_id?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type LegacyPaymentType = {
  __typename?: 'LegacyPaymentType';
  /** Gateway used to process payment */
  gateway?: Maybe<LegacyCreditCardGatewaysEnum>;
  /** Maximum order for the payment type */
  max_order?: Maybe<Scalars['Int']['output']>;
  /** Payment-specific attributes */
  metadata: Scalars['JSON']['output'];
  /** Minimum order for the payment type */
  min_order?: Maybe<Scalars['Int']['output']>;
  /** Name of the payment type */
  name: Scalars['String']['output'];
  occasions: Array<Maybe<Scalars['String']['output']>>;
  pos_code?: Maybe<Scalars['String']['output']>;
  /** Payment type */
  type: LegacyPaymentTypeEnum;
};

export enum LegacyPaymentTypeEnum {
  Cash = 'CASH',
  Check = 'CHECK',
  Creditcard = 'CREDITCARD',
  Giftcard = 'GIFTCARD',
  Savedpayment = 'SAVEDPAYMENT',
  Visacheckout = 'VISACHECKOUT'
}

export type LegacyPoint = {
  __typename?: 'LegacyPoint';
  coordinates: Array<Maybe<Scalars['Float']['output']>>;
  type: TypeEnum;
};

export type LegacyPolygon = {
  __typename?: 'LegacyPolygon';
  coordinates: Array<Maybe<Array<Maybe<Array<Maybe<Scalars['Float']['output']>>>>>>;
  type: LegacyPolygonTypeEnum;
};

export enum LegacyPolygonTypeEnum {
  Polygon = 'Polygon'
}

export type LegacyPricingBaseMatchRecord = {
  __typename?: 'LegacyPricingBaseMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  price?: Maybe<Scalars['Int']['output']>;
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyPricingBundleMatchRecord = {
  __typename?: 'LegacyPricingBundleMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  constituent_base_id: Scalars['String']['output'];
  constituent_class_id: Scalars['String']['output'];
  constituent_product_id: Scalars['String']['output'];
  constituent_size_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  price?: Maybe<Scalars['Int']['output']>;
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The id of the ProductMatchGroup that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if the bundle being matched has a constituent that is part of the specified ProductMatchGroup. */
  product_match_group_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyPricingLiteralMatchRecord = {
  __typename?: 'LegacyPricingLiteralMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** Flags that this a literal match record. Will always be true. */
  literal: Scalars['Boolean']['output'];
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  price?: Maybe<Scalars['Int']['output']>;
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export enum LegacyPricingModelEnum {
  Average = 'AVERAGE',
  BundlePreset = 'BUNDLE_PRESET',
  BundleSum = 'BUNDLE_SUM',
  Distinct = 'DISTINCT',
  Highest = 'HIGHEST',
  HighestPortion = 'HIGHEST_PORTION',
  Maximum = 'MAXIMUM',
  Minimum = 'MINIMUM'
}

export type LegacyPricingModifierMatchRecord = {
  __typename?: 'LegacyPricingModifierMatchRecord';
  /** The id of the ProductBase that this MatchRecord will be scoped to. ProductBase is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  base_id: Scalars['String']['output'];
  /** The id of the ProductClass that this MatchRecord will be scoped to. ProductClass is a business-case specific way of classifying products that, at the time of writing, will only be applicable to Pizza Hut. */
  class_id: Scalars['String']['output'];
  /** The id of the DeliveryZone that this MatchRecord should limit it's search to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified DeliveryZone. */
  delivery_zone_id: Scalars['String']['output'];
  /** The id of of the Modifiers that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied if a stand-alone product or bundle constituent with one of those Modifiers exists. */
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /** The id of the Occasion that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order is configured to use the specified Occasion. */
  occasion_id: Scalars['String']['output'];
  price?: Maybe<Scalars['Int']['output']>;
  /**
   * The id of the Product that this MatchRecord will be scoped to. This property is typically specified in all BaseMatchRecords, however it could potentially not be in scenarios like:
   *   - You're Pizza Hut, so your bundling makes use of a ProductBase or ProductClass as a way of selecting products. This is done for business case specific reasons discussed in a forthcoming article to be linked here.
   *   - The highly unlikely scenario that any product could be used as the base of a bundle.
   */
  product_id: Scalars['String']['output'];
  /** The size criteria of this MatchRecord. The id of a Size that this MatchRecord will be scoped to. If specified, this MatchRecord will only be satisfied for products of the specified size. */
  size_id: Scalars['String']['output'];
  /** The id of the TimeFrame that this MatchRecord should limit its scope to. If specified, this MatchRecord will only be satisfied if the current order falls inside the specified TimeFrame. */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyPricingRecords = {
  __typename?: 'LegacyPricingRecords';
  base_match_records: Array<Maybe<LegacyPricingBaseMatchRecord>>;
  bundle_match_records: Array<Maybe<LegacyPricingBundleMatchRecord>>;
  literal_match_records: Array<Maybe<LegacyPricingLiteralMatchRecord>>;
  modifier_match_records: Array<Maybe<LegacyPricingModifierMatchRecord>>;
};

export type LegacyProduct = {
  __typename?: 'LegacyProduct';
  base?: Maybe<LegacyBase>;
  bundle_products?: Maybe<Array<Maybe<LegacyBundleProduct>>>;
  cart_discount_id?: Maybe<Scalars['String']['output']>;
  cart_product_id?: Maybe<Scalars['String']['output']>;
  class_id?: Maybe<Scalars['String']['output']>;
  discount_product_display_order?: Maybe<Scalars['Int']['output']>;
  discount_product_id?: Maybe<Scalars['String']['output']>;
  discount_product_name?: Maybe<Scalars['String']['output']>;
  is_bundle?: Maybe<Scalars['Boolean']['output']>;
  modifier_defaults?: Maybe<Array<Maybe<LegacyProductModifierDefault>>>;
  modifiers?: Maybe<Array<Maybe<LegacyProductModifier>>>;
  name?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['Int']['output']>;
  price_before_benefits?: Maybe<Scalars['Int']['output']>;
  product_id?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['Int']['output']>;
  size?: Maybe<LegacySizeData>;
  special_instructions?: Maybe<Scalars['String']['output']>;
};

export type LegacyProductMatchGroup = {
  __typename?: 'LegacyProductMatchGroup';
  /** Description for the product group */
  description?: Maybe<Scalars['String']['output']>;
  /** An object composed of several arrays, each holding of a different type of MatchRecord. Each of these types of MatchRecord are useful for selecting different kinds of menu items. By unifying the items selected of these arrays of records, this object is interpreted as a subset of items within the menu. Common uses of a MatchRecord could be assigning prices to a subset of items or specifying what subset of items are part of a bundle. */
  match_records: LegacyMatchRecords;
  /** Name of the product group */
  name: Scalars['String']['output'];
  product_match_group_default?: Maybe<LegacyProductMatchgroupDefault>;
  /** ID for the product match group */
  product_match_group_id: Scalars['String']['output'];
};

export type LegacyProductMatchgroupDefault = {
  __typename?: 'LegacyProductMatchgroupDefault';
  /** Unique ID of the base of the product */
  base_id: Scalars['String']['output'];
  /** List of constituents that together make up a whole product. A half and half pizza is comprised of two constituents. */
  bundle_products: Array<Maybe<LegacyBaseProductInstance>>;
  /** Unique ID of the class of the product */
  class_id: Scalars['String']['output'];
  /** The list of modifiers for a product to be added to the cart */
  modifiers: Array<Maybe<LegacyModifierQuantitiesCombo>>;
  /** ID of the  product to be added to the cart */
  product_id: Scalars['String']['output'];
  /** ID of the product instance */
  product_match_group_default_id: Scalars['String']['output'];
  /** Unique ID of the size of the product */
  size_id: Scalars['String']['output'];
};

export type LegacyProductModifier = {
  __typename?: 'LegacyProductModifier';
  modifier_id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
  quantities?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
  quantities_scales?: Maybe<Array<Maybe<LegacyProductModifierScale>>>;
};

export type LegacyProductModifierDefault = {
  __typename?: 'LegacyProductModifierDefault';
  is_unavailable?: Maybe<Scalars['Boolean']['output']>;
  modifier_id?: Maybe<Scalars['String']['output']>;
  quantities?: Maybe<Array<Maybe<Scalars['Int']['output']>>>;
};

export type LegacyProductModifierGroup = {
  __typename?: 'LegacyProductModifierGroup';
  /** The display order of the modifier group */
  display_order: Scalars['Int']['output'];
  /** Indicates whether modifiers from this group are counted towards the modifier total for the product */
  is_counted: Scalars['Boolean']['output'];
  /** Indicates whether the modifier group can be split, as on a half and half pizza */
  is_splittable: Scalars['Boolean']['output'];
  /** Maximum number of modifiers allowed on a product for that modifier group */
  max_mods_allowed?: Maybe<Scalars['Int']['output']>;
  /** Minimum number of modifiers allowed on a product for that modifier group */
  min_mods_allowed?: Maybe<Scalars['Int']['output']>;
  /** The SoloModifierGroup object referenced by the mod_group_id value. */
  mod_group?: Maybe<LegacySoloModifierGroup>;
  /** ID of the modifier group */
  mod_group_id: Scalars['String']['output'];
};

export type LegacyProductModifierScale = {
  __typename?: 'LegacyProductModifierScale';
  name?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
  scale_id?: Maybe<Scalars['String']['output']>;
};

export type LegacyProductModifiersWithMetadata = {
  __typename?: 'LegacyProductModifiersWithMetadata';
  /** Indicates whether the modifier is unavailable */
  is_unavailable: Scalars['Boolean']['output'];
  /** Freeform JSON object providing supplemental type fields. */
  metadata?: Maybe<Scalars['JSON']['output']>;
  modifier?: Maybe<LegacySoloModifier>;
  /** ID of the modifier */
  modifier_id: Scalars['String']['output'];
  /** Contains miscellaneous nutrition data. This explicitly has no structure for the strings contained within it and the strings can be formatted as desired. */
  nutrition_information?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  /** List of quantities of modifiers */
  quantities: Array<Maybe<Scalars['Int']['output']>>;
  scale?: Maybe<LegacyScale>;
  /** The scale to use for the modifier */
  scale_id?: Maybe<Scalars['String']['output']>;
  /** The order in which modifiers should be added */
  stack_order?: Maybe<Scalars['Int']['output']>;
};

export type LegacyProductSizesWithMetadata = {
  __typename?: 'LegacyProductSizesWithMetadata';
  base?: Maybe<LegacySoloBase>;
  /** Base component of base_size */
  base_id: Scalars['String']['output'];
  /** List of product match groups for this bundle at this size */
  bundle_products: Array<Maybe<LegacyBundleProductMatchGroup>>;
  /** Placement of a size in the display order */
  display_order: Scalars['Int']['output'];
  /** Is true if this is the default base/size for this product */
  is_default: Scalars['Boolean']['output'];
  /** Maximum price for a product of a particular size */
  max_price?: Maybe<Scalars['Int']['output']>;
  /** Freeform JSON object providing supplemental type fields. */
  metadata: Scalars['JSON']['output'];
  /** List of modifiers available for a product that are overridden by size */
  modifiers: Array<Maybe<LegacyModifierConfigWithMetadata>>;
  /** Contains miscellaneous nutrition data. This explicitly has no structure for the strings contained within it and the strings can be formatted as desired. */
  nutrition_information?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  /** If a size is out of stock, the last date it is expected to be out */
  out_until?: Maybe<Scalars['String']['output']>;
  size?: Maybe<LegacySize>;
  /** ID of the size */
  size_id: Scalars['String']['output'];
  /** The number of splits available for a size */
  splits: Scalars['Int']['output'];
};

export type LegacyRedactedCustomer = {
  __typename?: 'LegacyRedactedCustomer';
  coppa_agreement?: Maybe<Scalars['Boolean']['output']>;
  first_name?: Maybe<Scalars['String']['output']>;
  verified_age_gate?: Maybe<Scalars['Boolean']['output']>;
};

/** Order Data will be redacted when a Storefront user does not own the order */
export type LegacyRedactedOrder = {
  __typename?: 'LegacyRedactedOrder';
  cart_id?: Maybe<Scalars['String']['output']>;
  client_id?: Maybe<Scalars['String']['output']>;
  client_name?: Maybe<Scalars['String']['output']>;
  create_delivery_response?: Maybe<LegacyDeliveryResponse>;
  customer?: Maybe<LegacyRedactedCustomer>;
  customer_id?: Maybe<Scalars['String']['output']>;
  discounted_amount?: Maybe<Scalars['Int']['output']>;
  discounts?: Maybe<Array<Maybe<LegacyDiscount>>>;
  fees?: Maybe<Array<Maybe<LegacyFee>>>;
  gratuity?: Maybe<Scalars['Int']['output']>;
  is_age_gated?: Maybe<Scalars['Boolean']['output']>;
  is_future_order?: Maybe<Scalars['Boolean']['output']>;
  /** Wheher the order is for guest or registered customer */
  is_guest: Scalars['Boolean']['output'];
  is_test?: Maybe<Scalars['Boolean']['output']>;
  metadata?: Maybe<Scalars['JSON']['output']>;
  occasion?: Maybe<LegacyOccasion>;
  order_id?: Maybe<Scalars['String']['output']>;
  order_number?: Maybe<Scalars['String']['output']>;
  order_refunds?: Maybe<Array<Maybe<LegacyOrderRefund>>>;
  order_time?: Maybe<Scalars['Date']['output']>;
  org_id?: Maybe<Scalars['String']['output']>;
  payments?: Maybe<Array<Maybe<LegacyPayment>>>;
  products?: Maybe<Array<Maybe<LegacyProduct>>>;
  promised_time?: Maybe<Scalars['Date']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  store?: Maybe<LegacyStoreData>;
  subtotal?: Maybe<Scalars['Int']['output']>;
  subtotal_before_benefits?: Maybe<Scalars['Int']['output']>;
  subtotal_before_order_level_benefits?: Maybe<Scalars['Int']['output']>;
  tax?: Maybe<Scalars['Int']['output']>;
  taxes?: Maybe<Array<Maybe<LegacyTaxItem>>>;
  taxes_by_group?: Maybe<Array<Maybe<LegacyTaxRuleGroupResult>>>;
  total?: Maybe<Scalars['Int']['output']>;
};

export enum LegacyRedeemableByEnum {
  Anyone = 'ANYONE',
  Promotion = 'PROMOTION',
  RegisteredCustomer = 'REGISTERED_CUSTOMER'
}

export type LegacyRefundPurpose = {
  __typename?: 'LegacyRefundPurpose';
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  refund_purpose_id?: Maybe<Scalars['String']['output']>;
};

export type LegacyRegulatoryTagModifiers = {
  __typename?: 'LegacyRegulatoryTagModifiers';
  /** The class ID this regulatory tag applies to. */
  class_id: Scalars['String']['output'];
  /** The modifier ID this regulatory tag applies to. */
  modifier_id: Scalars['String']['output'];
  /** This tag only applies to modifiers that have any of the quantities within this array. */
  quantities: Array<Scalars['String']['output']>;
  /** An array of regulatory tag strings. */
  tags: Array<Scalars['String']['output']>;
};

export type LegacyRegulatoryTagProducts = {
  __typename?: 'LegacyRegulatoryTagProducts';
  /** The class ID this regulatory tag applies to. */
  class_id: Scalars['String']['output'];
  /** The product ID this regulatory tag applies to. */
  product_id: Scalars['String']['output'];
  /** An array of regulatory tag strings. */
  tags: Array<Scalars['String']['output']>;
};

export type LegacyRegulatoryTagSizes = {
  __typename?: 'LegacyRegulatoryTagSizes';
  /** The class ID this regulatory tag applies to. */
  class_id: Scalars['String']['output'];
  /** The size ID this regulatory tag applies to. */
  size_id: Scalars['String']['output'];
  /** An array of regulatory tag strings. */
  tags: Array<Scalars['String']['output']>;
};

/** A master list of all the regulatory (tax) tags for modifiers, products, etc. */
export type LegacyRegulatoryTags = {
  __typename?: 'LegacyRegulatoryTags';
  /** The regulatory tags for modifiers. */
  modifiers: Array<LegacyRegulatoryTagModifiers>;
  /** The regulatory tags for products. */
  products: Array<LegacyRegulatoryTagProducts>;
  /** The regulatory tags for sizes. */
  sizes: Array<LegacyRegulatoryTagSizes>;
};

export type LegacyScale = {
  __typename?: 'LegacyScale';
  /** The name of the scale */
  name: Scalars['String']['output'];
  /** The ID of the scale */
  scale_id: Scalars['String']['output'];
  /** The increments for the scale */
  scale_increments: Array<LegacyScaleIncrement>;
};

export type LegacyScaleIncrement = {
  __typename?: 'LegacyScaleIncrement';
  /** The name of the increment */
  label: Scalars['String']['output'];
  /** The numerical multiplier that should be used by this increment */
  multiplier: Scalars['String']['output'];
  /** Contains miscellaneous nutrition data. This explicitly has no structure for the strings contained within it and the strings can be formatted as desired. */
  nutrition_information?: Maybe<Array<Scalars['String']['output']>>;
  /**
   * The POS short-hand identifier for this increment. This is the primary identifier used in the
   * transmission of the order to many systems outside of the platform.
   */
  pos_code?: Maybe<Scalars['String']['output']>;
  /** The quantity that this increment maps to */
  quantity: Scalars['Int']['output'];
};

export type LegacySize = {
  __typename?: 'LegacySize';
  /** Abbreviation for the size */
  abbreviation?: Maybe<Scalars['String']['output']>;
  /** ID of the class that the size belongs to */
  class_id: Scalars['String']['output'];
  display_name?: Maybe<Scalars['String']['output']>;
  /** Size metadata */
  metadata?: Maybe<Scalars['JSON']['output']>;
  /** Name of the size */
  name: Scalars['String']['output'];
  /**
   * The POS short-hand identifier for this size. This is the primary identifier used in the
   * transmission of the order to many systems outside of the platform.
   */
  pos_code?: Maybe<Scalars['String']['output']>;
  /** ID of the size */
  size_id: Scalars['String']['output'];
  /** Unique ID of the size */
  size_uuid?: Maybe<Scalars['String']['output']>;
};

export type LegacySizeData = {
  __typename?: 'LegacySizeData';
  name?: Maybe<Scalars['String']['output']>;
  pos_code?: Maybe<Scalars['String']['output']>;
  size_id?: Maybe<Scalars['String']['output']>;
};

/** Contains info for a specific base, such as a pizza crust type */
export type LegacySoloBase = {
  __typename?: 'LegacySoloBase';
  /** ID of the base */
  base_id: Scalars['String']['output'];
  /** Unique ID of the base */
  base_uuid?: Maybe<Scalars['String']['output']>;
  /** ID of the class that the base belongs to */
  class_id: Scalars['String']['output'];
  /** Description for the base */
  description?: Maybe<Scalars['String']['output']>;
  /** Base metadata */
  metadata?: Maybe<Scalars['JSON']['output']>;
  /** Name of the base */
  name: Scalars['String']['output'];
  /** The POS short-hand identifier for this Base */
  pos_code?: Maybe<Scalars['String']['output']>;
};

export type LegacySoloCategory = {
  __typename?: 'LegacySoloCategory';
  /** ID of the category */
  category_id: Scalars['String']['output'];
  /** Unique ID of the category */
  category_uuid?: Maybe<Scalars['String']['output']>;
  /** Description of the category */
  description?: Maybe<Scalars['String']['output']>;
  /** Display order of a category */
  display_order?: Maybe<Scalars['Int']['output']>;
  /** The path to the image representing the category */
  image?: Maybe<Scalars['String']['output']>;
  /** Metadata relevant to a category for the purpose of display */
  metadata?: Maybe<Scalars['JSON']['output']>;
  /** Name of the category */
  name: Scalars['String']['output'];
  /** List of products in a category */
  products: Array<LegacyCategoryProduct>;
  /** Category slug */
  slug?: Maybe<Scalars['String']['output']>;
  /** List of sub-categories contained within a category */
  sub_categories?: Maybe<Array<Scalars['String']['output']>>;
};

export type LegacySoloClass = {
  __typename?: 'LegacySoloClass';
  /** ID of the class */
  class_id: Scalars['String']['output'];
  /** Description for the class */
  description?: Maybe<Scalars['String']['output']>;
  /** Class metadata */
  metadata: Scalars['JSON']['output'];
  /** Name of the class */
  name: Scalars['String']['output'];
  /** The POS short-hand identifier for this Class */
  pos_code?: Maybe<Scalars['String']['output']>;
};

export type LegacySoloModifier = {
  __typename?: 'LegacySoloModifier';
  /** Abbreviation of the modifier */
  abbreviation?: Maybe<Scalars['String']['output']>;
  /** ID of the class that the modifier belongs to */
  class_id: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  display_name?: Maybe<Scalars['String']['output']>;
  /** The image to be displayed for a modifier */
  images: LegacySoloModifierImages;
  /** Modifier metadata */
  metadata: Scalars['JSON']['output'];
  /** ID of the modifier */
  modifier_id: Scalars['String']['output'];
  /** Unique ID of the modifier */
  modifier_uuid?: Maybe<Scalars['String']['output']>;
  /** Name of the modifier */
  name: Scalars['String']['output'];
  /** Contains miscellaneous nutrition data. This explicitly has no structure for the strings contained within it and the strings can be formatted as desired. */
  nutrition_information?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  /** If modifier is out of stock, the last date it is expected to be out */
  out_until?: Maybe<Scalars['String']['output']>;
  /**
   * The POS short-hand identifier for this modifier. This is the primary identifier used in the
   * transmission of the order to many systems outside of the platform.
   */
  pos_code?: Maybe<Scalars['String']['output']>;
  scale?: Maybe<LegacyScale>;
  /** The ID of the default Scale for this modifier. If null (and not overridden in per-product modifier configuration) this modifier uses literal quantities rather than scaled quantities. */
  scale_id?: Maybe<Scalars['String']['output']>;
  /** The order in which modifiers should be added */
  stack_order?: Maybe<Scalars['Int']['output']>;
};

export type LegacySoloModifierGroup = {
  __typename?: 'LegacySoloModifierGroup';
  /** Indicates whether multiple modifiers are allowed on a product */
  allow_multi: Scalars['Boolean']['output'];
  /** ID of the class that the modifier group belongs to */
  class_id: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  display_name?: Maybe<Scalars['String']['output']>;
  /** Indicates whether the modifier group can be split, as on a half and half pizza */
  is_splittable: Scalars['Boolean']['output'];
  /** Maximum number of modifiers allowed on a product for that modifier group */
  max_mods_allowed?: Maybe<Scalars['Int']['output']>;
  /** The maximum number of instances of a single modifier allowed on a product */
  max_per_modifier?: Maybe<Scalars['Int']['output']>;
  /** Modifier group metadata */
  metadata: Scalars['JSON']['output'];
  /** Minimum number of modifiers allowed on a product for that modifier group */
  min_mods_allowed?: Maybe<Scalars['Int']['output']>;
  /** ID of the modifier group */
  mod_group_id: Scalars['String']['output'];
  /** Unique ID for the modifier group */
  mod_group_uuid?: Maybe<Scalars['String']['output']>;
  /** Contains the modifiers within a modifier group */
  modifiers: Array<Maybe<LegacyModifierGroupModifier>>;
  /** Name of the modifier group */
  name: Scalars['String']['output'];
};

/** The image to be displayed for a modifier */
export type LegacySoloModifierImages = {
  __typename?: 'LegacySoloModifierImages';
  primary?: Maybe<Scalars['String']['output']>;
  secondary?: Maybe<Scalars['String']['output']>;
  /** The file name of the image to be displayed for a modifier */
  whole_image?: Maybe<Scalars['String']['output']>;
};

export type LegacySoloOccasion = {
  __typename?: 'LegacySoloOccasion';
  /** Indicates whether the occasion allows for tips to be added to the order */
  allow_tip: Scalars['Boolean']['output'];
  /** Indicates whether a discount should be applied to the net price */
  apply_discount_to_net: Scalars['Boolean']['output'];
  display_name?: Maybe<Scalars['String']['output']>;
  /** The display order of the occasion */
  display_order: Scalars['Int']['output'];
  /** Indicates whether the service time for an occasion is manual */
  is_manual_service_time: Scalars['Boolean']['output'];
  /** Indicates whether the minimum cost of the order should include the discount */
  is_min_with_discount: Scalars['Boolean']['output'];
  /** Indicates whether the service time should have a morning reset */
  is_service_time_am_reset: Scalars['Boolean']['output'];
  /** This is used for store search. Occasions where the store needs to support catering, delivery, or where the customer will go to the store will use DISTANCE. */
  localization_method: LegacyOccasionLocalizationMethodEnum;
  /** Maximum order amount for a specific occasion */
  max_order?: Maybe<Scalars['Int']['output']>;
  /** Metadata relevant to an occasion for the purpose of display */
  metadata?: Maybe<Scalars['JSON']['output']>;
  /** Minimum order amount for a specific occasion */
  min_order?: Maybe<Scalars['Int']['output']>;
  /** Name of the occasion */
  name: Scalars['String']['output'];
  /** ID for the occasion */
  occasion_id: Scalars['String']['output'];
  /** The POS short-hand identifier for this Occasion */
  pos_code?: Maybe<Scalars['String']['output']>;
  /** The time expected for an order of a specific occasion to be completed */
  service_time?: Maybe<Scalars['Int']['output']>;
  /** The service time POS code for a specific occasion */
  service_time_pos_code?: Maybe<Scalars['String']['output']>;
  /** The number of minutes to default to when resetting the service time */
  service_time_reset_amount?: Maybe<Scalars['Int']['output']>;
};

export type LegacySoloProduct = {
  __typename?: 'LegacySoloProduct';
  allow_half_and_half: Scalars['Boolean']['output'];
  /** List of categories to which a product belongs */
  categories: Array<Maybe<Scalars['String']['output']>>;
  /** Unique ID of the product's class */
  class_id: Scalars['String']['output'];
  /** Default price of the product using default size */
  default_price?: Maybe<Scalars['Float']['output']>;
  /** Long description of the product */
  description?: Maybe<Scalars['String']['output']>;
  display_name?: Maybe<Scalars['String']['output']>;
  /** Flattened constituent products for bundle_products. */
  flat_constituent_products?: Maybe<LegacySoloProduct>;
  /** Indicates whether special instructions should be hidden */
  hide_special_instructions: Scalars['Boolean']['output'];
  /** The path to the product image */
  image?: Maybe<Scalars['String']['output']>;
  /** Indicates whether a product requires age verification */
  is_age_gated: Scalars['Boolean']['output'];
  /** Whether this product is a bundle */
  is_bundle: Scalars['Boolean']['output'];
  /** Indicates whether a product can be customized */
  is_customizable: Scalars['Boolean']['output'];
  /** Indicates whether a product should not be shown on the menu (i.e. it only appears in a deal) */
  is_hidden_from_menu: Scalars['Boolean']['output'];
  /** Indicates whether a product can be added to the cart without customization */
  is_quick_add: Scalars['Boolean']['output'];
  /** Indicates whether a product is exempt from tax */
  is_tax_exempt: Scalars['Boolean']['output'];
  /** Legal text applicable to a product */
  legal_text?: Maybe<Scalars['String']['output']>;
  /** The maximum number of total allowed products */
  max_number_of_allowed_products?: Maybe<Scalars['Int']['output']>;
  /** The maximum number of any single modifier allowed on a product */
  max_per_modifier?: Maybe<Scalars['Int']['output']>;
  /** The maximum number of total modifiers allowed on a product */
  max_total_modifiers?: Maybe<Scalars['Int']['output']>;
  /** Freeform JSON object providing supplemental type fields. */
  metadata: Scalars['JSON']['output'];
  /** List of modifier groups available for a product */
  modifier_groups: Array<Maybe<LegacyProductModifierGroup>>;
  /** List of modifiers in a product's recipe */
  modifiers: Array<Maybe<LegacyProductModifiersWithMetadata>>;
  /** Product name */
  name: Scalars['String']['output'];
  /** Contains miscellaneous nutrition data. This explicitly has no structure for the strings contained within it and the strings can be formatted as desired. */
  nutrition_information?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  /** If a product is out of stock, the last date it is expected to be out */
  out_until?: Maybe<Scalars['String']['output']>;
  /**
   * The POS short-hand identifier for this product. This is the primary identifier used in the
   * transmission of the order to many systems outside of the platform.
   */
  pos_code?: Maybe<Scalars['String']['output']>;
  pricing?: Maybe<LegacyPricingRecords>;
  /** The algorithm this product is priced with */
  pricing_model_key: LegacyPricingModelEnum;
  /** ID of the product */
  product_id: Scalars['String']['output'];
  /** Unique ID of the product */
  product_uuid?: Maybe<Scalars['String']['output']>;
  /** Short description of the product */
  short_description?: Maybe<Scalars['String']['output']>;
  /** Indicates whether to display a dynamic topping visualizer */
  show_visualizer: Scalars['Boolean']['output'];
  /** List of sizes for a product */
  sizes: Array<Maybe<LegacyProductSizesWithMetadata>>;
  /** Product slug */
  slug?: Maybe<Scalars['String']['output']>;
  time_frames: Array<Maybe<LegacySparseOccasionTimeFrame>>;
  /** Product type */
  type?: Maybe<Scalars['String']['output']>;
};

export type LegacySparseOccasionTimeFrame = {
  __typename?: 'LegacySparseOccasionTimeFrame';
  /** ID of the occasion */
  occasion_id: Scalars['String']['output'];
  /** Use menu.store.time_frames.offset_close */
  offset_close: Scalars['Int']['output'];
  /** Use menu.store.time_frames.offset_open */
  offset_open: Scalars['Int']['output'];
  /** ID of the timeframe */
  time_frame_id: Scalars['String']['output'];
};

export type LegacyStore = Node & {
  __typename?: 'LegacyStore';
  /** Store address line one */
  address1: Scalars['String']['output'];
  /** Store address line two */
  address2?: Maybe<Scalars['String']['output']>;
  /** Store address line three */
  address3?: Maybe<Scalars['String']['output']>;
  /** Store address line four */
  address4?: Maybe<Scalars['String']['output']>;
  /** Indicates whether the store allows future orders */
  allows_future_orders: Scalars['Boolean']['output'];
  /** Store city */
  city: Scalars['String']['output'];
  company?: Maybe<Scalars['String']['output']>;
  /** Store country. Two-character country code */
  country: Scalars['String']['output'];
  /** Delivery external business name */
  delivery_external_business_name?: Maybe<Scalars['String']['output']>;
  /** Store delivery zones */
  delivery_zones: Array<Maybe<LegacyDeliveryZone>>;
  /** Number of days ahead the user is allowed to order */
  future_order_days?: Maybe<Scalars['Int']['output']>;
  /** Store hours */
  hours: Array<Maybe<LegacySparseOccasionTimeFrame>>;
  id: Scalars['ID']['output'];
  /** Physical landmark near the store to assist customers in locating it */
  landmark?: Maybe<Scalars['String']['output']>;
  /** The legacy menu belonging to the store. */
  legacyMenu?: Maybe<LegacyFullStoreMenu>;
  /** Store-specific attributes */
  metadata: Scalars['JSON']['output'];
  /** Store name */
  name: Scalars['String']['output'];
  /** Occasions offered by a store, such as delivery, carryout or dine-in */
  occasions: Array<Maybe<LegacySoloOccasion>>;
  /** Organization ID */
  org_id: Scalars['String']['output'];
  /** Store payment types */
  payment_types: Array<Maybe<LegacyPaymentType>>;
  /** Store phone number */
  phone_number: Scalars['String']['output'];
  point: LegacyPoint;
  /** ZIP or postal code of the store */
  postal_code: Scalars['String']['output'];
  /** Whether the client should display unavailable items */
  show_unavailable_stock: Scalars['Boolean']['output'];
  /** Start of business day for reporting/future order purposes */
  start_of_day: Scalars['String']['output'];
  /** Store state */
  state: Scalars['String']['output'];
  /** Current store status. Can be one of ENABLED, DISABLED, CLOSED, OFFLINE, TESTING, BROCHURE or CART_ONLY. */
  status: LegacyStoreStatusEnum;
  /** Store database ID */
  store_id: Scalars['Int']['output'];
  /** Store number. The ID given to a store by an organization, used for finding store information in the stores array. */
  store_number: Scalars['String']['output'];
  /** Time frames to indicate when the store is open */
  time_frames: Array<Maybe<LegacyStoreTimeFrame>>;
  /** Time zone (per IANA tz database) */
  timezone: Scalars['String']['output'];
};

/** The connection type for LegacyStore. */
export type LegacyStoreConnection = {
  __typename?: 'LegacyStoreConnection';
  /** A list of edges. */
  edges: Array<LegacyStoreEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The total count of all edges. */
  totalCount: Scalars['Int']['output'];
};

export type LegacyStoreData = {
  __typename?: 'LegacyStoreData';
  address1?: Maybe<Scalars['String']['output']>;
  address2?: Maybe<Scalars['String']['output']>;
  address3?: Maybe<Scalars['String']['output']>;
  address4?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  phone_number?: Maybe<Scalars['String']['output']>;
  postal_code?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  store_id?: Maybe<Scalars['Int']['output']>;
  store_number?: Maybe<Scalars['String']['output']>;
  timezone?: Maybe<Scalars['String']['output']>;
};

/** An edge in a connection. */
export type LegacyStoreEdge = {
  __typename?: 'LegacyStoreEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<LegacyStore>;
};

export enum LegacyStoreStatusEnum {
  Brochure = 'BROCHURE',
  CartOnly = 'CART_ONLY',
  Closed = 'CLOSED',
  Disabled = 'DISABLED',
  Enabled = 'ENABLED',
  Offline = 'OFFLINE',
  Testing = 'TESTING'
}

export type LegacyStoreTimeFrame = {
  __typename?: 'LegacyStoreTimeFrame';
  /** Setting this to 'true' makes this time frame denote a period of unavailability. */
  blackout: Scalars['Boolean']['output'];
  /** The index(es) of the day(s) of the week that should have availability. Possible values start with 1 (Monday) through 7 (Sunday). */
  days: Array<Maybe<Scalars['Int']['output']>>;
  /** The number of hours of availability that will follow the internal start time. */
  duration: Scalars['TimeWithoutZone']['output'];
  /** End date of the availability time frame. */
  end_date?: Maybe<Scalars['String']['output']>;
  /** Time of day that availability should begin. */
  interval_start_time: Scalars['String']['output'];
  /** Name given to the time frame */
  name?: Maybe<Scalars['String']['output']>;
  /** The number of minutes before closing that a store will stop accepting orders for that day. */
  offset_close?: Maybe<Scalars['Int']['output']>;
  /** The number of minutes after opening that a store will begin fulfilling orders. */
  offset_open?: Maybe<Scalars['Int']['output']>;
  /** Start date of the availability time frame. */
  start_date?: Maybe<Scalars['String']['output']>;
  /** ID of the timeframe */
  time_frame_id: Scalars['String']['output'];
  /** When considering multiple time frames, the priority of the time frame. */
  weight: Scalars['Int']['output'];
};

export type LegacySubdiscountsListItem = {
  __typename?: 'LegacySubdiscountsListItem';
  /** Discount ID */
  discount_id: Scalars['String']['output'];
};

export type LegacyTax = {
  __typename?: 'LegacyTax';
  amount?: Maybe<Scalars['Float']['output']>;
  item_id?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type LegacyTaxEntity = {
  __typename?: 'LegacyTaxEntity';
  application_stage?: Maybe<Scalars['Int']['output']>;
  apply_after_discounts?: Maybe<Scalars['Boolean']['output']>;
  include_prior_tax?: Maybe<Scalars['Boolean']['output']>;
  tax_entity_id?: Maybe<Scalars['String']['output']>;
  tax_rate?: Maybe<Scalars['Int']['output']>;
};

export type LegacyTaxItem = {
  __typename?: 'LegacyTaxItem';
  amount?: Maybe<Scalars['Float']['output']>;
  item_id?: Maybe<Scalars['String']['output']>;
  rule_id?: Maybe<Scalars['String']['output']>;
  rule_name?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type LegacyTaxRuleGroupResult = {
  __typename?: 'LegacyTaxRuleGroupResult';
  rule_group_display_name?: Maybe<Scalars['String']['output']>;
  rule_group_id?: Maybe<Scalars['String']['output']>;
  rule_group_name?: Maybe<Scalars['String']['output']>;
  rule_results?: Maybe<Array<Maybe<LegacyTaxRuleResult>>>;
  total?: Maybe<Scalars['Int']['output']>;
};

export type LegacyTaxRuleResult = {
  __typename?: 'LegacyTaxRuleResult';
  rounding_mode?: Maybe<Scalars['String']['output']>;
  rule_id?: Maybe<Scalars['String']['output']>;
  rule_name?: Maybe<Scalars['String']['output']>;
  taxes?: Maybe<Array<Maybe<LegacyTax>>>;
  total?: Maybe<Scalars['Int']['output']>;
};

export type LegacyTimeQuery = {
  end_time?: InputMaybe<Scalars['String']['input']>;
  start_time?: InputMaybe<Scalars['String']['input']>;
};

/**
 * An application of Promotion on Cart used to be displayed on
 * LineItem interface, to avoid nesting it is similar to CartPromotion
 * type but there is no requiredItems and effects.
 */
export type LineItemCartPromotion = {
  __typename?: 'LineItemCartPromotion';
  /** The promotion instance identifier */
  cartPromotionId: Scalars['ID']['output'];
  /**
   * The Redemption Code that was used to apply this instance of the promotion.
   * Will be null if a redemption code was not used for this instance.
   */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Promotion description */
  description?: Maybe<Scalars['String']['output']>;
  /**
   * DEPRECATED
   * If fetched, this field will make an additional call to the loyalty provider, causing latency issues.
   * The LoyaltyOffer that was used to apply this instance of the promotion.
   * Will be null if an offer was not used for this instance.
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer nested in Promotions array instead. Effective May 2024
   */
  loyaltyOffer?: Maybe<LoyaltyOffer>;
  /** Promotion name */
  name: Scalars['String']['output'];
  /** Promotion entity that represents a discount strategy with a set of restriction criteria (requirements) and effects */
  promotion?: Maybe<Promotion>;
};

export type LineItemNotFoundError = Error & {
  __typename?: 'LineItemNotFoundError';
  lineItemId: Scalars['UUID']['output'];
  message: Scalars['String']['output'];
};

/**
 * An application of Promotion on Order used to be displayed on
 * LineItem interface, to avoid nesting it is similar to OrderPromotion
 * type but there is no requiredItems and effects.
 */
export type LineItemOrderPromotion = {
  __typename?: 'LineItemOrderPromotion';
  /**
   * The Redemption Code that was used to apply this instance of the promotion.
   * Will be null if a redemption code was not used for this instance.
   */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Line Item Order Promotion description */
  description?: Maybe<Scalars['String']['output']>;
  /**
   * The LoyaltyOffer that was used to apply this instance of the promotion.
   * Will be null if an offer was not used for this instance.
   */
  loyaltyOffer?: Maybe<LoyaltyOffer>;
  /** Line Item Order Promotion name */
  name: Scalars['String']['output'];
  /** Unique identifier for an OrderPromotion */
  orderPromotionId: Scalars['ID']['output'];
};

/**
 * The lineItem being targeted by the override is no longer in the cart.
 * Prompt Customer to remove the line item override from the cart.
 */
export type LineItemOverrideTargetNotInCart = OrderabilityConflict & {
  __typename?: 'LineItemOverrideTargetNotInCart';
  lineItemId: Scalars['UUID']['output'];
  message: Scalars['String']['output'];
};

/** Input for localizing or relocalizing a cart. Omitting for a field means it should remain unchanged. */
export type LocalizeCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  /** The delivery address for the order, if applicable. */
  deliveryAddress?: InputMaybe<CartDeliveryAddressInput>;
  /** The delivery provider for the order, if applicable. */
  deliveryProvider?: InputMaybe<DeliveryProvider>;
  /** The dining occasion for this order (e.g., DINE_IN, CARRYOUT, etc.) */
  occasion: DiningOccasion;
  /** The previous order ID. */
  previousOrderId?: InputMaybe<Scalars['UUID']['input']>;
  /** The time the customer requested to receive their food. */
  requestedTime?: InputMaybe<Scalars['DateTime']['input']>;
  /** The store number where the order will be fulfilled. */
  storeNumber: Scalars['String']['input'];
};

export type LocalizeCartResponse = CartDeliveryAddressMissingFieldsError | LocalizeCartResponseSuccess | NoMenuForStoreError | StoreNotFoundError;

export type LocalizeCartResponseSuccess = {
  __typename?: 'LocalizeCartResponseSuccess';
  cart: Cart;
};

export type LoginMethod = FacebookLoginMethod | PasswordLoginMethod;

/** Any user-generated action or system-generated action performed on the user's behalf */
export type LoyaltyActivity = {
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  loyaltyActivityId: Scalars['String']['output'];
  title?: Maybe<Scalars['String']['output']>;
  type: LoyaltyActivityType;
};

export type LoyaltyActivityConnection = {
  __typename?: 'LoyaltyActivityConnection';
  edges: Array<LoyaltyActivityEdge>;
  pageInfo: PageInfo;
};

export type LoyaltyActivityEdge = {
  __typename?: 'LoyaltyActivityEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<LoyaltyActivity>;
};

export type LoyaltyActivityTimeRangeInput = {
  /** Latest time in filter range */
  endTime?: InputMaybe<Scalars['DateTime']['input']>;
  /** Earliest time in filter range */
  startTime?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Defines specific type of activity used for tracking loyalty account related actions */
export enum LoyaltyActivityType {
  /** Indicates an action when customer meet requirements to get badge */
  BadgeEarned = 'BADGE_EARNED',
  /** Indicates an action when customer meet requirements for challenge */
  ChallengeRedeemed = 'CHALLENGE_REDEEMED',
  /** Indicates an action when new offer available for customer */
  OfferAdded = 'OFFER_ADDED',
  /** Indicates an action when customer used available offer */
  OfferRedeemed = 'OFFER_REDEEMED',
  /** Indicates an action when customer order submitted to loyalty provider */
  OrderCompleted = 'ORDER_COMPLETED',
  /** Indicates an action when transaction for refund recorded to loyalty provider */
  OrderRefunded = 'ORDER_REFUNDED',
  /** Indicates an action when customer earned some points (from order, as a gift, ect.) */
  PointsAdded = 'POINTS_ADDED',
  /** Indicates an action when earned points wasn't used and expired */
  PointsExpired = 'POINTS_EXPIRED',
  /** Indicates an action when customer account balance has changed */
  PointsUpdated = 'POINTS_UPDATED',
  /** Indicates an action when new customer joined loyalty program by invite (for inviter) */
  ReferralAccepted = 'REFERRAL_ACCEPTED',
  /** Indicates an action when customer invited friend in loyalty program */
  ReferralSent = 'REFERRAL_SENT',
  /** Indicates an action when customer joined loyalty program by invite (for invitee) */
  ReferralUsed = 'REFERRAL_USED',
  /** Indicates an action when customer used available reward */
  RewardRedeemed = 'REWARD_REDEEMED',
  /** Indicates an action which is not supported by Loyalty DGS */
  Unsupported = 'UNSUPPORTED'
}

/** An error indicating there was a problem authorizing the associated loyalty offers. */
export type LoyaltyAuthorizationError = Error & {
  __typename?: 'LoyaltyAuthorizationError';
  /** The loyalty authorization type name. */
  loyaltyErrorType?: Maybe<Scalars['String']['output']>;
  /** The associated loyalty offers. */
  loyaltyOfferIds?: Maybe<Array<Scalars['ExternalID']['output']>>;
  /** The error message. */
  message: Scalars['String']['output'];
};

/** A representation of a user's achievement for completing a certain action */
export type LoyaltyBadge = {
  __typename?: 'LoyaltyBadge';
  description: Scalars['String']['output'];
  earnedTime?: Maybe<Scalars['DateTime']['output']>;
  imageUrl?: Maybe<Scalars['URL']['output']>;
  isEarned: Scalars['Boolean']['output'];
  loyaltyBadgeId: Scalars['ExternalID']['output'];
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  title: Scalars['String']['output'];
};

export type LoyaltyBadgeConnection = {
  __typename?: 'LoyaltyBadgeConnection';
  edges: Array<LoyaltyBadgeEdge>;
  pageInfo: PageInfo;
};

export type LoyaltyBadgeEdge = {
  __typename?: 'LoyaltyBadgeEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<LoyaltyBadge>;
};

/**
 * Represents additional items related to loyalty transactions that appear below the main transaction line items.
 * This may include taxes, fees, donations, or tips associated with a loyalty transaction
 */
export type LoyaltyBelowLineItemsInput = {
  /** A list of donations made during the loyalty transaction, represented by the LoyaltyDonationInput type */
  donations?: InputMaybe<Array<LoyaltyDonationInput>>;
  /** A list of fees associated with the loyalty transaction, represented by the LoyaltyFeeInput type */
  fees?: InputMaybe<Array<LoyaltyFeeInput>>;
  /** The total purchase amount before taxes and fees and after discounts in the lowest currency denomination (ex: cents instead of dollars) */
  subtotal?: InputMaybe<MoneyInput>;
  /** A list of taxes applied to the loyalty transaction, each defined using the LoyaltyTaxInput type */
  taxes?: InputMaybe<Array<LoyaltyTaxInput>>;
  /** The tip amount for the loyalty transaction, defined using the MoneyInput type */
  tip?: InputMaybe<MoneyInput>;
};

/** Incentivized actions a user can take to get an award */
export type LoyaltyChallenge = {
  categories: Array<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  details?: Maybe<Scalars['String']['output']>;
  endTime?: Maybe<Scalars['DateTime']['output']>;
  imageUrl?: Maybe<Scalars['URL']['output']>;
  isActive: Scalars['Boolean']['output'];
  loyaltyChallengeId: Scalars['ExternalID']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  outcomes: Array<LoyaltyChallengeOutcome>;
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  salesChannels: Array<SalesChannel>;
  startTime?: Maybe<Scalars['DateTime']['output']>;
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type LoyaltyChallengeConnection = {
  __typename?: 'LoyaltyChallengeConnection';
  edges: Array<LoyaltyChallengeEdge>;
  pageInfo: PageInfo;
};

export type LoyaltyChallengeEdge = {
  __typename?: 'LoyaltyChallengeEdge';
  cursor: Scalars['String']['output'];
  node?: Maybe<LoyaltyChallenge>;
};

/** When this challenge is completed, issue metrics (ex: points) to the user */
export type LoyaltyChallengeMetricOutcome = {
  __typename?: 'LoyaltyChallengeMetricOutcome';
  /** The type of metric the user will earn on challenge completion */
  metricType: LoyaltyMetricType;
  /** The value of the metric the user will earn on challenge completion */
  metricValue: Scalars['NonNegativeInt']['output'];
};

/** Indicates whether a challenge is not found or not available for this customer */
export type LoyaltyChallengeNotFoundError = Error & {
  __typename?: 'LoyaltyChallengeNotFoundError';
  loyaltyChallengeId: Scalars['ExternalID']['output'];
  message: Scalars['String']['output'];
};

/** When this challenge is completed, issue an offer to the user */
export type LoyaltyChallengeOfferOutcome = {
  __typename?: 'LoyaltyChallengeOfferOutcome';
  /** The offer to be issued to the user on challenge completion */
  loyaltyOffer: LoyaltyOffer;
};

/** All of available outcomes that can result from a challenge's completion */
export type LoyaltyChallengeOutcome = LoyaltyChallengeMetricOutcome | LoyaltyChallengeOfferOutcome | LoyaltyChallengeRewardOutcome | UnsupportedLoyaltyChallengeOutcome;

/** When this challenge is completed, issue a reward to the user */
export type LoyaltyChallengeRewardOutcome = {
  __typename?: 'LoyaltyChallengeRewardOutcome';
  /** The reward to be issued to the user on challenge completion */
  loyaltyReward: LoyaltyReward;
};

/** Provide a link for the user to complete a survey on an external site */
export type LoyaltyCompleteSurveyChallenge = LoyaltyChallenge & {
  __typename?: 'LoyaltyCompleteSurveyChallenge';
  categories: Array<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  details?: Maybe<Scalars['String']['output']>;
  endTime?: Maybe<Scalars['DateTime']['output']>;
  imageUrl?: Maybe<Scalars['URL']['output']>;
  isActive: Scalars['Boolean']['output'];
  loyaltyChallengeId: Scalars['ExternalID']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  outcomes: Array<LoyaltyChallengeOutcome>;
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  salesChannels: Array<SalesChannel>;
  startTime?: Maybe<Scalars['DateTime']['output']>;
  surveyUrl: Scalars['URL']['output'];
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** Provide awareness for an activity the user can complete. Default loyalty challenge state until extra parameters are added */
export type LoyaltyDefaultChallenge = LoyaltyChallenge & {
  __typename?: 'LoyaltyDefaultChallenge';
  categories: Array<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  details?: Maybe<Scalars['String']['output']>;
  endTime?: Maybe<Scalars['DateTime']['output']>;
  imageUrl?: Maybe<Scalars['URL']['output']>;
  isActive: Scalars['Boolean']['output'];
  loyaltyChallengeId: Scalars['ExternalID']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  outcomes: Array<LoyaltyChallengeOutcome>;
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  salesChannels: Array<SalesChannel>;
  startTime?: Maybe<Scalars['DateTime']['output']>;
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** Loyalty Donations details */
export type LoyaltyDonationInput = {
  /** The amount of the donation, defined using the MoneyInput type, which includes the value and currency information */
  amount: MoneyInput;
  /** The name of the donation being applied */
  name?: InputMaybe<Scalars['String']['input']>;
};

/** Loyalty Fees details */
export type LoyaltyFeeInput = {
  /** The amount of the fee, defined using the MoneyInput type, which includes the value and currency information */
  amount: MoneyInput;
  /** The name of the fee being applied */
  name?: InputMaybe<Scalars['String']['input']>;
  /** The name of the fee type being applied, defined using the FeeType enum */
  type: FeeType;
};

/** Loyalty Line Item Details */
export type LoyaltyLineItemInput = {
  /**
   * Brand-provided keywords used to denote this item as part of some classification.
   * E.g. 'desserts', 'drinks', 'sides', 'family meals', 'kids meal'.
   */
  brandTags?: InputMaybe<Array<Scalars['NonEmptyString']['input']>>;
  /** Line item code */
  lineItemCode?: InputMaybe<Scalars['ExternalID']['input']>;
  /** Line item identifier */
  lineItemId: Scalars['ExternalID']['input'];
  /** Name of the line item */
  name: Scalars['String']['input'];
  /** Line item price after promotions being applied */
  priceAfterPromotions: MoneyInput;
  /** Line item price before promotions being applied */
  priceBeforePromotions?: InputMaybe<MoneyInput>;
  /** Quantity of the line item */
  quantity: Scalars['NonNegativeInt']['input'];
};

/** A specific type of activity that is related to the earning or birning of a metric */
export type LoyaltyMetricActivity = LoyaltyActivity & {
  __typename?: 'LoyaltyMetricActivity';
  /** Date and time when this activity was recorded */
  createdAt: Scalars['DateTime']['output'];
  /** Description of the activity */
  description?: Maybe<Scalars['String']['output']>;
  /** Date and time when this activity expire, if applicable */
  expiresAt?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier for the loyalty metric activity */
  loyaltyActivityId: Scalars['String']['output'];
  /** Type of metric being tracked */
  metricType: LoyaltyMetricType;
  /** Numerical value associated with the metric */
  metricValue: Scalars['Int']['output'];
  /** Title of activity */
  title?: Maybe<Scalars['String']['output']>;
  /** Category of loyalty activity */
  type: LoyaltyActivityType;
};

/** Details an individual source of loyalty points earned, including the name and amount of points contributed by that specific source. */
export type LoyaltyMetricSource = {
  __typename?: 'LoyaltyMetricSource';
  /** The total points earned from this source. Points must be a non-negative float. */
  rawValue: Scalars['NonNegativeFloat']['output'];
  /** The name or description of the loyalty point source. */
  title: Scalars['String']['output'];
  /** The total points earned from this source, always rounded down to an integer that drops the decimal. Points must be a non-negative integer. */
  value: Scalars['NonNegativeInt']['output'];
};

/** Summary of the current state of the user's metric balance */
export type LoyaltyMetricSummary = {
  __typename?: 'LoyaltyMetricSummary';
  /** Summary of metrics related to a customer's order history */
  orders?: Maybe<LoyaltyOrderSummary>;
  /** Summary of metrics related to a customer's point balance */
  points?: Maybe<LoyaltyPointSummary>;
  /** Summary of metrics related to a customer's total money spent (in the currency of the organization) */
  totalSpend?: Maybe<LoyaltyTotalSpendSummary>;
};

/**
 * Support metrics that can be accumulated by a customer (ex: points, sky miles, etc.)
 * For now, only points are supported
 */
export enum LoyaltyMetricType {
  /** The loyalty metric type */
  Points = 'POINTS'
}

/** Reason why a loyalty offer added to the cart is not applied.   */
export enum LoyaltyNotAppliedReason {
  OfferNotActive = 'OFFER_NOT_ACTIVE',
  OfferNotRedeemable = 'OFFER_NOT_REDEEMABLE',
  PromotionNotApplied = 'PROMOTION_NOT_APPLIED'
}

/** Represents a loyalty offer available to customers */
export type LoyaltyOffer = {
  __typename?: 'LoyaltyOffer';
  /** Categories associated with the offer */
  categories: Array<Scalars['String']['output']>;
  /** ID for this offer, if it is an instance of an offer, issued to a customer */
  customerLoyaltyOfferId?: Maybe<Scalars['ExternalID']['output']>;
  /** Detailed description of the offer */
  description?: Maybe<Scalars['String']['output']>;
  /** Extra details about the offer */
  details?: Maybe<Scalars['String']['output']>;
  /** Offer expiration date and time */
  endTime?: Maybe<Scalars['DateTime']['output']>;
  /** URL to the offer's main image */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Indicates if the offer is currently active */
  isActive: Scalars['Boolean']['output'];
  /** Unique identifier for the loyalty offer */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** ID of the parent, or root, offer that this instance may have been issued from */
  loyaltyOfferRootId?: Maybe<Scalars['ExternalID']['output']>;
  /** Associated loyalty reward ID */
  loyaltyRewardId?: Maybe<Scalars['ExternalID']['output']>;
  /** Additional metadata */
  metadata?: Maybe<Scalars['String']['output']>;
  /** Type of metric used (e.g., POINTS) */
  metricType: LoyaltyMetricType;
  /** Value of the loyalty metric */
  metricValue: Scalars['NonNegativeInt']['output'];
  /** Linked promotion details */
  promotion?: Maybe<Promotion>;
  /** Timestamp of when the offer was redeemed */
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  /** Sales channels where the offer is available */
  salesChannels: Array<SalesChannel>;
  /** Offer start date and time */
  startTime?: Maybe<Scalars['DateTime']['output']>;
  /** URL to the offer's thumbnail image */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** Title of the loyalty offer */
  title?: Maybe<Scalars['String']['output']>;
};

/** Represents a paginated connection of loyalty offers */
export type LoyaltyOfferConnection = {
  __typename?: 'LoyaltyOfferConnection';
  /** A list of edges representing loyalty offers */
  edges: Array<LoyaltyOfferEdge>;
  /** Pagination information for this connection */
  pageInfo: PageInfo;
};

/** Represents an edge in a paginated list of loyalty offers */
export type LoyaltyOfferEdge = {
  __typename?: 'LoyaltyOfferEdge';
  /** A cursor for use in pagination */
  cursor: Scalars['String']['output'];
  /** The loyalty offer associated with this edge */
  node?: Maybe<LoyaltyOffer>;
};

/** Error indicating the offer is not active */
export type LoyaltyOfferNotActiveError = Error & {
  __typename?: 'LoyaltyOfferNotActiveError';
  /** Unique loyalty offer id */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** A loyalty offer was added to the cart but the benefits are not able to be applied to the cart */
export type LoyaltyOfferNotApplied = CartWarning & {
  __typename?: 'LoyaltyOfferNotApplied';
  loyaltyOffer?: Maybe<LoyaltyOffer>;
  message: Scalars['String']['output'];
  reason: LoyaltyNotAppliedReason;
};

/** Offer being added to the cart was not able to be retrieved from LoyaltyDGS */
export type LoyaltyOfferNotFoundError = Error & {
  __typename?: 'LoyaltyOfferNotFoundError';
  /** Unique loyalty offer id */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Error indicating multiple offers were not found */
export type LoyaltyOffersNotFoundError = Error & {
  __typename?: 'LoyaltyOffersNotFoundError';
  /** List of loyalty offer IDs that were not found */
  loyaltyOfferIds: Array<Scalars['ExternalID']['output']>;
  /** Error message */
  message: Scalars['String']['output'];
};

/** Summary of metrics related to a customer's order history */
export type LoyaltyOrderSummary = {
  __typename?: 'LoyaltyOrderSummary';
  /** Number of orders fulfilled in the last 30 days (Must be enabled by your Marigold representative) */
  countLast30Days?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Number of orders fulfilled in the last 365 days (Must be enabled by your Marigold representative) */
  countLast365Days?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** The number of fulfilled orders the customer must complete in order to reach the next tier (Must be enabled by your Marigold representative) */
  countUntilNextTier?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Within the last 365 days, the earliest order the user has placed (Must be enabled by your Marigold representative) */
  earliestOrderLast365days?: Maybe<Scalars['DateTime']['output']>;
};

/** Summary of metrics related to a customer's point balance */
export type LoyaltyPointSummary = {
  __typename?: 'LoyaltyPointSummary';
  /** Amount the user has in their account (does not include holdValue) */
  currentValue: Scalars['NonNegativeInt']['output'];
  /** Amount that will be removed from the users account after the valueExpiringAt DateTime */
  expiringValue?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** When the users expiring points will be removed from their account */
  expiringValueDate?: Maybe<Scalars['DateTime']['output']>;
  /** Amount on hold due to pending orders. Will be removed after the order is closed */
  holdValue: Scalars['NonNegativeInt']['output'];
  /** Total amount of points burned during the life of the customers loyalty account */
  lifetimeBurnedValue?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Total amount of points earned during the life of the customers loyalty account */
  lifetimeEarnedValue?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Amount until the user unlocks the next level of rewards */
  valueUntilNextReward?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Amount until the user reaches the next loyalty tier */
  valueUntilNextTier?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Amount earned this year (Must be enabled by your Marigold representative) */
  yearToDateEarnedValue?: Maybe<Scalars['NonNegativeInt']['output']>;
};

/** The customer's loyalty profile */
export type LoyaltyProfile = {
  __typename?: 'LoyaltyProfile';
  /** When the user's loyalty profile was created */
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  /** Current loyalty tier (if brand-enabled), that is typically driven by a user's purchase frequency */
  currentTier?: Maybe<LoyaltyTier>;
  /**
   * Current loyalty tier (if brand-enabled), that is typically driven by a user's purchase frequency (Deprecated)
   * @deprecated to be replaced by currentTier.title. Start Date: 2024-07-31 End Date: 2025-01-31
   */
  currentTierName?: Maybe<Scalars['String']['output']>;
  /**
   * Indicates whether the user has opted in or out of receiving marketing communications via email
   * @deprecated marketing preferences are no longer tracked by loyalty-dgs
   */
  isSubscribedToMarketingEmails: Scalars['Boolean']['output'];
  /** Unique identifier for the users loyalty profile */
  loyaltyProfileId: Scalars['ExternalID']['output'];
  /** Summary of the user's balance across all supported metrics */
  metricSummary: LoyaltyMetricSummary;
  /** Loyalty code that customers can share with non-registered customers to get a referral bonus */
  referralCode?: Maybe<Scalars['String']['output']>;
  /** Loyalty profile status */
  status: LoyaltyProfileStatus;
  /** Loyalty profile tiers */
  tiers: Array<LoyaltyTier>;
};

/** Error returned when a loyalty profile is not found */
export type LoyaltyProfileNotFoundError = Error & {
  __typename?: 'LoyaltyProfileNotFoundError';
  /** The unique identifier of the customer's loyalty profile */
  customerId: Scalars['UUID']['output'];
  /** Message describing the error */
  message: Scalars['String']['output'];
};

/** The possible statuses for a loyalty profile. */
export enum LoyaltyProfileStatus {
  /** The profile is active and the user has access to loyalty features. */
  Active = 'ACTIVE',
  /** The profile is banned and the user is restricted from accessing loyalty features. */
  Banned = 'BANNED',
  /** The profile is deactivated and the user cannot access loyalty features. */
  Deactivated = 'DEACTIVATED',
  /** An error occurred during account creation, and will be retried later. */
  Pending = 'PENDING'
}

/** Prompt the user to take action over an extended period of time (ex: make 10 purchases in 1 month) */
export type LoyaltyPunchcardChallenge = LoyaltyChallenge & {
  __typename?: 'LoyaltyPunchcardChallenge';
  categories: Array<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  details?: Maybe<Scalars['String']['output']>;
  endTime?: Maybe<Scalars['DateTime']['output']>;
  imageUrl?: Maybe<Scalars['URL']['output']>;
  isActive: Scalars['Boolean']['output'];
  loyaltyChallengeId: Scalars['ExternalID']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  outcomes: Array<LoyaltyChallengeOutcome>;
  punchesRequired?: Maybe<Scalars['NonNegativeInt']['output']>;
  punchesTaken?: Maybe<Scalars['NonNegativeInt']['output']>;
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  salesChannels: Array<SalesChannel>;
  startTime?: Maybe<Scalars['DateTime']['output']>;
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** Interface denoting the association between metrics and a redemption outcome. See implementing types for currently supported outcomes */
export type LoyaltyReward = {
  /** Brusiness categories associated with this reward (ex: FLASH, FEATURED, etc.) */
  categories: Array<Scalars['String']['output']>;
  /** Description of the reward */
  description?: Maybe<Scalars['String']['output']>;
  /** Extra string field for capturing loyalty-provider-specific details associated with the reward */
  details?: Maybe<Scalars['String']['output']>;
  /** When the reward's redemption period ends */
  endTime?: Maybe<Scalars['DateTime']['output']>;
  /** Full image url of the reward */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Denotes if the customer this is quieried with has enough points to redeem this reward */
  isActive: Scalars['Boolean']['output'];
  /** Unique identifier for the reward */
  loyaltyRewardId: Scalars['ExternalID']['output'];
  /** Extra string field for capturing loyalty-provider-specific metadata associated with the reward */
  metadata?: Maybe<Scalars['String']['output']>;
  /** The type of metrics used to redeem this reward (only POINTS is supported at this time) */
  metricType: LoyaltyMetricType;
  /** The total amount of metrics used to redeem this reward */
  metricValue?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** When the reward was redeemed (if it is no longer active) */
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  /** The sales channels that this reward can be redeemed in */
  salesChannels: Array<SalesChannel>;
  /** When the reward's redemption period starts */
  startTime?: Maybe<Scalars['DateTime']['output']>;
  /** Smaller image url of the reward */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** Title of the reward */
  title?: Maybe<Scalars['String']['output']>;
};

/** Represents a paginated connection of loyalty rewards */
export type LoyaltyRewardConnection = {
  __typename?: 'LoyaltyRewardConnection';
  /** A list of edges representing loyalty rewards */
  edges: Array<LoyaltyRewardEdge>;
  /** Pagination information for this connection */
  pageInfo: PageInfo;
};

/** Represents an edge in a paginated list of loyalty rewards */
export type LoyaltyRewardEdge = {
  __typename?: 'LoyaltyRewardEdge';
  /** A cursor for use in pagination */
  cursor: Scalars['String']['output'];
  /** The loyalty reward associated with this edge */
  node?: Maybe<LoyaltyReward>;
};

/** Loyalty Rewards who's redemption results in an issued offer to be added to a cart */
export type LoyaltyRewardOffer = LoyaltyReward & {
  __typename?: 'LoyaltyRewardOffer';
  /** Brusiness categories associated with this reward (ex: FLASH, FEATURED, etc.) */
  categories: Array<Scalars['String']['output']>;
  /** Description of the reward */
  description?: Maybe<Scalars['String']['output']>;
  /** Extra string field for capturing loyalty-provider-specific details associated with the reward */
  details?: Maybe<Scalars['String']['output']>;
  /** When the reward's redemption period ends */
  endTime?: Maybe<Scalars['DateTime']['output']>;
  /** Full image url of the reward */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Denotes if the customer this is quieried with has enough points to redeem this reward */
  isActive: Scalars['Boolean']['output'];
  /** Unique identifier for the reward */
  loyaltyRewardId: Scalars['ExternalID']['output'];
  /** Extra string field for capturing loyalty-provider-specific metadata associated with the reward */
  metadata?: Maybe<Scalars['String']['output']>;
  /** The type of metrics used to redeem this reward (only POINTS is supported at this time) */
  metricType: LoyaltyMetricType;
  /** The total amount of metrics used to redeem this reward */
  metricValue?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** When the reward was redeemed (if it is no longer active) */
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  /** The sales channels that this reward can be redeemed in */
  salesChannels: Array<SalesChannel>;
  /** When the reward's redemption period starts */
  startTime?: Maybe<Scalars['DateTime']['output']>;
  /** Smaller image url of the reward */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** Title of the reward */
  title?: Maybe<Scalars['String']['output']>;
};

/** Rewards that when redeemed, issue a digital code or physical merchandise */
export type LoyaltyRewardProduct = LoyaltyReward & {
  __typename?: 'LoyaltyRewardProduct';
  /** Brusiness categories associated with this reward (ex: FLASH, FEATURED, etc.) */
  categories: Array<Scalars['String']['output']>;
  /** Description of the reward */
  description?: Maybe<Scalars['String']['output']>;
  /** Extra string field for capturing loyalty-provider-specific details associated with the reward */
  details?: Maybe<Scalars['String']['output']>;
  /** When the reward's redemption period ends */
  endTime?: Maybe<Scalars['DateTime']['output']>;
  /** Full image url of the reward */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Denotes if the customer this is quieried with has enough points to redeem this reward */
  isActive: Scalars['Boolean']['output'];
  /** Unique identifier for the reward */
  loyaltyRewardId: Scalars['ExternalID']['output'];
  /** Extra string field for capturing loyalty-provider-specific metadata associated with the reward */
  metadata?: Maybe<Scalars['String']['output']>;
  /** The type of metrics used to redeem this reward (only POINTS is supported at this time) */
  metricType: LoyaltyMetricType;
  /** The total amount of metrics used to redeem this reward */
  metricValue?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** When the reward was redeemed (if it is no longer active) */
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  /** The current amount of times this reward has been redeemed by this customer */
  redemptionCount?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** The maximum amount of times this reward can be redeemed for this customer */
  redemptionMax?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** The sales channels that this reward can be redeemed in */
  salesChannels: Array<SalesChannel>;
  /** When the reward's redemption period starts */
  startTime?: Maybe<Scalars['DateTime']['output']>;
  /** Smaller image url of the reward */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** Title of the reward */
  title?: Maybe<Scalars['String']['output']>;
};

/** Loyalty Taxes details */
export type LoyaltyTaxInput = {
  /** The amount of the tax, defined using the MoneyInput type, which includes the value and currency information */
  amount: MoneyInput;
  /** The name of the tax being applied */
  name?: InputMaybe<Scalars['String']['input']>;
};

/** The customer's current loyalty tier, which affects point earn rules */
export type LoyaltyTier = {
  __typename?: 'LoyaltyTier';
  /** The description of the tier */
  description?: Maybe<Scalars['String']['output']>;
  /** Determines expiring date of the tier */
  expiringDate?: Maybe<Scalars['DateTime']['output']>;
  /** Determines how many points a user earns based on the subtotal of the order */
  multiplier?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** Determines loyalty tier requirements */
  requirements: Array<LoyaltyTierRequirement>;
  /**
   * Determines loyalty tier thresholds
   * @deprecated to be replaced by requirements
   */
  thresholds?: Maybe<LoyaltyTierThresholdSummary>;
  /** The name of the tier */
  title: Scalars['String']['output'];
};

/** The list of requirements needed for a customer to reach this tier, the list of requirements are handled as an AND condition */
export type LoyaltyTierRequirement = {
  __typename?: 'LoyaltyTierRequirement';
  /** Threshold current value */
  currentValue?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** Maximum value required for threshold */
  maxValue?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** Minimum value required for threshold */
  minValue?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** Type of the requirement */
  type: LoyaltyTierRequirementType;
};

/** Types of activities a customer must achieve in order to meet a tiers requirements */
export enum LoyaltyTierRequirementType {
  /** Total points earned, as determined by the point-earn rule of the backing loyalty provider */
  TotalMoneySpent = 'TOTAL_MONEY_SPENT',
  /** Total fulfilled orders (i.e. payment captured, food delivered, and order is closed) */
  TotalOrdersFulfilled = 'TOTAL_ORDERS_FULFILLED',
  /** Total money spent on fulfilled orders, as measured in the brand's default currency. Pending orders or cancelled orders do not count to this total */
  TotalPointsEarned = 'TOTAL_POINTS_EARNED'
}

/** Loyalty Tier Threshold */
export type LoyaltyTierThreshold = {
  __typename?: 'LoyaltyTierThreshold';
  /** Threshold current value */
  currentValue?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** Maximum value required for threshold */
  maxValue?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** Minimum value required for threshold */
  minValue?: Maybe<Scalars['NonNegativeFloat']['output']>;
};

/** Loyalty Tier Threshold Summary */
export type LoyaltyTierThresholdSummary = {
  __typename?: 'LoyaltyTierThresholdSummary';
  /** Loyalty Tier Threshold Summary by order count */
  orders?: Maybe<LoyaltyTierThreshold>;
  /** Loyalty Tier Threshold Summary by points */
  points?: Maybe<LoyaltyTierThreshold>;
  /** Loyalty Tier Threshold Summary by order total spend */
  spend?: Maybe<LoyaltyTierThreshold>;
};

/** Summary of metrics related to a customer's total money spent (in the currency of the organization) */
export type LoyaltyTotalSpendSummary = {
  __typename?: 'LoyaltyTotalSpendSummary';
  /** Amount of spend in the organizations's currency that the customer must make in order to reach the top tier (Must be enabled by your Marigold representative) */
  amountUntilTopTier?: Maybe<Scalars['NonNegativeInt']['output']>;
};

/** Prompt the user to add additional detail to their profile. The client will drive this experience and updates will go through the Customer Profile */
export type LoyaltyUpdateProfileChallenge = LoyaltyChallenge & {
  __typename?: 'LoyaltyUpdateProfileChallenge';
  categories: Array<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  details?: Maybe<Scalars['String']['output']>;
  endTime?: Maybe<Scalars['DateTime']['output']>;
  fieldsToUpdate: Array<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['URL']['output']>;
  isActive: Scalars['Boolean']['output'];
  loyaltyChallengeId: Scalars['ExternalID']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  outcomes: Array<LoyaltyChallengeOutcome>;
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  salesChannels: Array<SalesChannel>;
  startTime?: Maybe<Scalars['DateTime']['output']>;
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** A requirement that defines which types of manager approvals are required for an in-store promotion to be used (i.e. customer comps, employee discounts, open $/% off, etc). */
export type ManagerApprovalRequirement = {
  __typename?: 'ManagerApprovalRequirement';
  /** The manager approvals that are required for an in-store promotion to be used. */
  requiredApprovals: Array<ManagerApprovalType>;
};

/** Enum defining the possible types of manager approvals that are required for an in-store promotion to be used. */
export enum ManagerApprovalType {
  /** The PIN manager type. */
  Pin = 'PIN',
  /** The signature manager type. */
  Signature = 'SIGNATURE'
}

/** A requirement that defines the maximum number of times a promotion can be redeemed by a particular customer per day. */
export type MaxTotalUsesPerCustomerPerDayRequirement = {
  __typename?: 'MaxTotalUsesPerCustomerPerDayRequirement';
  /** The maximum number of times a promotion can be redeemed by a customer per day */
  maxTotalUsesPerDay: Scalars['PositiveInt']['output'];
};

/**
 * Promotion is not satisfied due to the customer already reaching their max total uses per customer per day.
 * Remove the promotion from the cart & notify the customer.
 */
export type MaxTotalUsesPerCustomerPerDayRequirementExceeded = PromotionNotAppliedReason & {
  __typename?: 'MaxTotalUsesPerCustomerPerDayRequirementExceeded';
  maxTotalUsesPerDay: Scalars['PositiveInt']['output'];
  message: Scalars['String']['output'];
};

/** A requirement that defines the maximum number of times a promotion can be redeemed by a particular customer. */
export type MaxTotalUsesPerCustomerRequirement = {
  __typename?: 'MaxTotalUsesPerCustomerRequirement';
  /** The maximum number of times a promotion can be redeemed by a customer. */
  maxTotalUses: Scalars['PositiveInt']['output'];
};

/**
 * Promotion is not satisfied due to the customer already reaching their max total uses per customer.
 * Remove the promotion from the cart & notify the customer.
 */
export type MaxTotalUsesPerCustomerRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'MaxTotalUsesPerCustomerRequirementNotMet';
  maxTotalUses: Scalars['PositiveInt']['output'];
  message: Scalars['String']['output'];
};

/** A requirement that defines the maximum number of times a redemption code can be used for a promotion. */
export type MaxTotalUsesPerRedemptionCodeRequirement = {
  __typename?: 'MaxTotalUsesPerRedemptionCodeRequirement';
  /** The maximum number of times a redemption code can be used for a promotion. */
  maxTotalUses: Scalars['PositiveInt']['output'];
};

/**
 * Promotion is not satisfied due to the redemption code already reaching its max total uses per code.
 * Remove the promotion from the cart & notify the customer.
 */
export type MaxTotalUsesPerRedemptionCodeRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'MaxTotalUsesPerRedemptionCodeRequirementNotMet';
  maxTotalUses: Scalars['PositiveInt']['output'];
  message: Scalars['String']['output'];
};

/** A requirement that defines the maximum number of times a promotion can be redeemed. */
export type MaxTotalUsesRequirement = {
  __typename?: 'MaxTotalUsesRequirement';
  /** The maximum number of times a promotion can be redeemed. */
  maxTotalUses: Scalars['PositiveInt']['output'];
};

/**
 * Promotion is not satisfied due to the redemption code already reaching its max total uses.
 * Remove the promotion from the cart & notify the customer.
 */
export type MaxTotalUsesRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'MaxTotalUsesRequirementNotMet';
  maxTotalUses: Scalars['PositiveInt']['output'];
  message: Scalars['String']['output'];
};

/** A menu represents the collection of entities available for purchase. */
export type Menu = Node & {
  __typename?: 'Menu';
  /** Fetch a bundle by 'brandDistinctAttribute1' */
  bundleByBrandDistinctAttribute1?: Maybe<Bundle>;
  /** Fetch a bundle by 'brandDistinctAttribute2' */
  bundleByBrandDistinctAttribute2?: Maybe<Bundle>;
  /** Fetch a bundle by 'brandDistinctAttribute3' */
  bundleByBrandDistinctAttribute3?: Maybe<Bundle>;
  /** Fetch a bundle by 'bundleCode' */
  bundleByCode?: Maybe<Bundle>;
  /** List of all bundles contained in the menu. */
  bundles: BundleConnection;
  /** Fetch bundles by 'slug' */
  bundlesBySlug: Array<Bundle>;
  /** List of all categories contained in the menu. */
  categories: CategoryConnection;
  /** Fetch a category by 'categoryCode' */
  categoryByCode?: Maybe<Category>;
  /**
   * The sales channel that this menu belongs to. If this menu has been uploaded to a menuChannel, this will return the first sales channel from the menuChannel.
   * @deprecated Use 'Menu.salesChannels'
   */
  channel: SalesChannel;
  /** Fetch a daypart by 'daypartCode'. */
  daypartByCode?: Maybe<Daypart>;
  /** List of all dayparts contained in the menu. */
  dayparts: DaypartConnection;
  id: Scalars['ID']['output'];
  /** The brand-provided identifier for the menu. */
  menuCode: Scalars['ExternalID']['output'];
  /** The UUID for this menu generated at upload time. */
  menuId: Scalars['UUID']['output'];
  /** Returns a list of all modifiers present in the menu. */
  modifiers: Array<Modifier>;
  /** The customer-facing display name of the menu. */
  name?: Maybe<Scalars['String']['output']>;
  /** Returns a list of all option values present in the menu. */
  optionValues: Array<OptionValue>;
  /** Fetch a product by 'brandDistinctAttribute1' */
  productByBrandDistinctAttribute1?: Maybe<Product>;
  /** Fetch a product by 'brandDistinctAttribute2' */
  productByBrandDistinctAttribute2?: Maybe<Product>;
  /** Fetch a product by 'brandDistinctAttribute3' */
  productByBrandDistinctAttribute3?: Maybe<Product>;
  /** Fetch a product by 'productCode' */
  productByCode?: Maybe<Product>;
  /** List of all variants contained in the menu */
  productVariants: ProductVariantConnection;
  /** List of all products contained in the menu. */
  products: ProductConnection;
  /** Fetch a products by 'slug' */
  productsBySlug: Array<Product>;
  /** The sales channels that the menu published with. */
  salesChannels: Array<SalesChannel>;
  /** The store that this menu belongs to. */
  store: Store;
  /** Fetch a variant by 'ProductVariant.brandDistinctAttribute1' */
  variantByBrandDistinctAttribute1?: Maybe<ProductVariant>;
  /** Fetch a variant by 'ProductVariant.brandDistinctAttribute2' */
  variantByBrandDistinctAttribute2?: Maybe<ProductVariant>;
  /** Fetch a variant by 'ProductVariant.brandDistinctAttribute3' */
  variantByBrandDistinctAttribute3?: Maybe<ProductVariant>;
  /** Fetch variants by 'slug' */
  variantsBySlug: Array<ProductVariant>;
  /**
   * Menu version.
   * @deprecated The version field has been used as a timestamp while we figured out if we want some form of proper version. We decided timestamps were the correct approach. We're now making that explicit through the 'Menu.uploadedAt' field.
   */
  version: Scalars['String']['output'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuBundleByBrandDistinctAttribute1Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuBundleByBrandDistinctAttribute2Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuBundleByBrandDistinctAttribute3Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuBundleByCodeArgs = {
  bundleCode: Scalars['ExternalID']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuBundlesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  bundleCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
  categorized?: InputMaybe<Scalars['Boolean']['input']>;
  categoryCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  orderBy?: InputMaybe<BundleOrderByInput>;
};


/** A menu represents the collection of entities available for purchase. */
export type MenuBundlesBySlugArgs = {
  slug: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuCategoriesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  categoryCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
};


/** A menu represents the collection of entities available for purchase. */
export type MenuCategoryByCodeArgs = {
  categoryCode: Scalars['ExternalID']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuDaypartByCodeArgs = {
  daypartCode: Scalars['ExternalID']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuDaypartsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
};


/** A menu represents the collection of entities available for purchase. */
export type MenuProductByBrandDistinctAttribute1Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuProductByBrandDistinctAttribute2Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuProductByBrandDistinctAttribute3Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuProductByCodeArgs = {
  productCode: Scalars['ExternalID']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuProductVariantsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  categorized?: InputMaybe<Scalars['Boolean']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  variantCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};


/** A menu represents the collection of entities available for purchase. */
export type MenuProductsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  blackouts?: InputMaybe<ProductBlackoutFilterInput>;
  categorized?: InputMaybe<Scalars['Boolean']['input']>;
  categoryCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  orderBy?: InputMaybe<ProductOrderByInput>;
  productCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};


/** A menu represents the collection of entities available for purchase. */
export type MenuProductsBySlugArgs = {
  slug: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuVariantByBrandDistinctAttribute1Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuVariantByBrandDistinctAttribute2Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuVariantByBrandDistinctAttribute3Args = {
  attribute: Scalars['NonEmptyString']['input'];
};


/** A menu represents the collection of entities available for purchase. */
export type MenuVariantsBySlugArgs = {
  slug: Scalars['NonEmptyString']['input'];
};

/** The connection type for Menu. */
export type MenuConnection = {
  __typename?: 'MenuConnection';
  /** A list of edges. */
  edges: Array<MenuEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type MenuEdge = {
  __typename?: 'MenuEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<Menu>;
};

export enum MenuItemBlackoutReason {
  ComingSoon = 'COMING_SOON',
  OutOfStock = 'OUT_OF_STOCK'
}

/** Metafield represent custom metadata attached to a resource. */
export type Metafield = {
  __typename?: 'Metafield';
  /** The description of a metafield. */
  description?: Maybe<Scalars['String']['output']>;
  /** The key name for a metafield. */
  key: Scalars['String']['output'];
  /** The namespace for a metafield. */
  namespace: Scalars['String']['output'];
  /** The value of a metafield. */
  value: Scalars['String']['output'];
  /** Represents the metafield value type. */
  valueType: MetafieldValueType;
};

/** An auto-generated type for paginating through multiple Metafields. */
export type MetafieldConnection = {
  __typename?: 'MetafieldConnection';
  /** A list of edges. */
  edges: Array<MetafieldEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An auto-generated type which holds one Metafield and a cursor during pagination. */
export type MetafieldEdge = {
  __typename?: 'MetafieldEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of MetafieldEdge. */
  node: Metafield;
};

/** A meta field input type. */
export type MetafieldInput = {
  /** The description of the metafield. */
  description?: InputMaybe<Scalars['String']['input']>;
  /** The key for the metafield. */
  key: Scalars['String']['input'];
  /** The namespace for the metafield. */
  namespace: Scalars['String']['input'];
  /** The value of the metafield. */
  value: Scalars['String']['input'];
  /** The value type of the metafield. */
  valueType: MetafieldValueType;
};

/** A meta field reference input type. */
export type MetafieldReferenceInput = {
  /** The key for the metafield. */
  key: Scalars['String']['input'];
  /** The namespace for the metafield. */
  namespace: Scalars['String']['input'];
};

/** The meta field value type. */
export enum MetafieldValueType {
  /** The Integer value. */
  Integer = 'INTEGER',
  /** The JSON value as string. */
  JsonString = 'JSON_STRING',
  /** The String value. */
  String = 'STRING'
}

/** Represents an error that occurs when mutation is used prior to setting up configurations for transcend */
export type MissingPreferencesManagementProviderConfigError = Error & {
  __typename?: 'MissingPreferencesManagementProviderConfigError';
  /** Message describing the error */
  message: Scalars['String']['output'];
};

/** Either dropoffAt or pickupAt must be provided. */
export type MissingTimeArgumentsError = Error & {
  __typename?: 'MissingTimeArgumentsError';
  message: Scalars['String']['output'];
};

/** A Modifier represents the modifier that is made at the slot level. */
export type Modifier = HasMetafields & {
  __typename?: 'Modifier';
  /** Data for determining whether this modifier is available for sale. */
  availability: ItemAvailability;
  /**
   * Indicate if this modifier has been flagged as blackout for this store. Blacked out items are those that are removed from sale by store management for operational reasons.
   * @deprecated Use 'blackoutExpiry' instead. If blackoutExpiry is null, the modifier is not in black out.
   */
  blackout: Scalars['Boolean']['output'];
  /** The time at which 'blackout' will expire. If null, the modifier is not in black out. */
  blackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier defined by the brand for this modifier */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Brand-provided keywords used to denote this modifier as part of some classification of modifiers. E.g 'vegetarian' */
  brandTags: Array<Scalars['String']['output']>;
  /** Selected default modifier weight */
  defaultWeight?: Maybe<ModifierWeight>;
  /** The images for this modifier. */
  images: Array<Image>;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The brand-provided, stable identifier for the product modifier. Must be unique to the menu. */
  modifierCode: Scalars['ExternalID']['output'];
  /** The customer-facing display name of the product modifier. */
  name?: Maybe<Scalars['String']['output']>;
  /** The primary image for this modifier. */
  primaryImage?: Maybe<Image>;
  /** Keywords used to identify a modifier as potentially being eligible for particular promotions. */
  promoTags: Array<Scalars['String']['output']>;
  /** The list of weights available to to the product modifier. If this is being resolved in relation to a variant, this will return the weight information. Otherwise, it will return an empty array. */
  weights: Array<ModifierWeight>;
};


/** A Modifier represents the modifier that is made at the slot level. */
export type ModifierMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A Modifier represents the modifier that is made at the slot level. */
export type ModifierMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** A Modifier represents the modifier that is made at the slot level. */
export type ModifierWeightsArgs = {
  modifierWeightCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};

export type ModifierAvailabilityDeadline = PickupDeadline & {
  __typename?: 'ModifierAvailabilityDeadline';
  lineItem: CartLineItem;
  modifierCode: Scalars['ExternalID']['output'];
  time: Scalars['DateTime']['output'];
};

/** Slot Modifier Category Effect */
export type ModifierCategoryEffect = {
  __typename?: 'ModifierCategoryEffect';
  /** Modifier effect id */
  modifierEffectId: Scalars['UUID']['output'];
  /** Modifier Effect */
  modifierPricingEffect: ModifierPricingEffect;
  /** Slot Code */
  slotCode: Scalars['String']['output'];
  /** Modifier Weight */
  weight: Scalars['NonNegativeFloat']['output'];
};

/** Slot Modifier Effect */
export type ModifierEffect = ModifierCategoryEffect | SpecificModifierEffect;

/** Slot Modifier Pricing Effect */
export type ModifierPricingEffect = AmountOffPromotion | FixedPricePromotion | PercentOffPromotion;

/** Specific Slot Modifier Requirement */
export type ModifierRequirement = {
  __typename?: 'ModifierRequirement';
  /** Modifier requirement id */
  modifierRequirementId: Scalars['UUID']['output'];
  /** Modifiers */
  modifiers: Array<PromoModifier>;
  /** Slot Code */
  slotCode: Scalars['String']['output'];
  /** Modifier Weight */
  weight: Scalars['PositiveFloat']['output'];
};

/** A ModifierWeight represents the degree to which a modifier should be applied. */
export type ModifierWeight = HasMetafields & {
  __typename?: 'ModifierWeight';
  /** Unique identifier defined by the brand for this modifier weight */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier weight */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier weight */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The brand-provided, stable identifier for the product. Must be unique to the menu. */
  modifierWeightCode: Scalars['ExternalID']['output'];
  /** The customer-facing display name of the modifier weight. */
  name?: Maybe<Scalars['String']['output']>;
  /** The nutrition information of the modifier weight. */
  nutritionInformation: Array<Scalars['String']['output']>;
  /** The price of applying the weight. */
  price: Money;
  /** The numerical value representing the weight. */
  value: Scalars['NonNegativeFloat']['output'];
};


/** A ModifierWeight represents the degree to which a modifier should be applied. */
export type ModifierWeightMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A ModifierWeight represents the degree to which a modifier should be applied. */
export type ModifierWeightMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A monetary value in a specific currency. */
export type Money = {
  __typename?: 'Money';
  /** The monetary amount, in the currency's smallest unit. */
  amount: Scalars['NonNegativeInt']['output'];
  /** The three-letter code of the currency being represented. */
  currencyCode: CurrencyCode;
};

/** A monetary value input in a specific currency. */
export type MoneyInput = {
  /** The monetary amount, in the currency's smallest unit. */
  amount: Scalars['NonNegativeInt']['input'];
  /** The three-letter code of the currency being represented. */
  currencyCode?: CurrencyCode;
};

/**
 * Return this error if the user doesn't have enough points to redeem any of the offers
 * (only occurs if offers were issued from rewards)
 */
export type MultipleInsufficientLoyaltyMetricsError = Error & {
  __typename?: 'MultipleInsufficientLoyaltyMetricsError';
  loyaltyOfferIds: Array<Scalars['ExternalID']['output']>;
  message: Scalars['String']['output'];
};

export type Mutation = {
  __typename?: 'Mutation';
  /**
   * Add extra tip to an order.
   * Extra tips are not taxable.
   * Extra tips are not allowed for orders that have been fulfilled.
   * Extra tips are not supported by all payment providers.
   */
  addExtraOrderTip: AddExtraOrderTipResponse;
  /** Add own favorite item */
  addFavoriteItem: AddFavoriteItemResponse;
  /** Add own favorite order */
  addFavoriteOrder: AddFavoriteOrderResponse;
  /** Add own favorite store */
  addFavoriteStore: AddFavoriteStoreResponse;
  /** Add funds to an existing gift card */
  addFundsToGiftCard: AddFundsToGiftCardResponse;
  /** Add items to the cart */
  addLineItemsToCart: AddLineItemsToCartResponse;
  /** Apply Loyalty Offer to the cart. */
  applyOfferToCart: ApplyOfferToCartResponse;
  /** Apply promo code to cart */
  applyPromoCodeToCart: ApplyPromoCodeToCartResponse;
  /** Storefront operation to retrieve necessary configuration for the payments frontend SDK */
  beginCardCapture: BeginCardCaptureResponse;
  /** Initiate a checkout payment session. Returns a token and configuration data for payment sdk */
  beginCartPaymentSession: BeginCartPaymentSessionResponse;
  /** Initiate a payment session. Returns a token, session details, and configuration data for client sdk */
  beginPaymentSession: BeginPaymentSessionResponse;
  cancelOwnOrder: CancelOwnOrderResponse;
  /** Claim all loyalty offers for the current customer */
  claimAllLoyaltyOffers: ClaimAllLoyaltyOffersResponse;
  /**
   * Claim a Surrendered Cart for the current customer.
   *
   * Primary use case will be to transfer carts from guest accounts to logged in account. The newly logged in customer's account auth token
   * must be used to claim a cart that was previously Surrendered.
   *
   * This mutation will be destructive if there is already a cart belonging to the new customer for the channel,
   * even if the cart being transferred is empty or unlocalized.
   */
  claimCart: ClaimCartResponse;
  /** Claim a loyalty offer for the current customer */
  claimLoyaltyOffer: ClaimLoyaltyOfferResponse;
  /** Storefront mutation for a customer to complete change of the primary identifier (email or phone, depending on customer profile requirements set for particular org). */
  confirmIdentifierChange: ConfirmIdentifierChangeResponse;
  /** Storefront mutation for a customer to complete verification of an identifier requested by this customer or on his behalf. */
  confirmIdentifierVerification: ConfirmIdentifierVerificationResponse;
  /**
   * DEPRECATED. Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
   * Create a full cart for order submission.
   * This will overwrite any existing cart the customer has for the channel.
   * @deprecated Redundant: Mutliple mutations can be triggered in the same GraphQL query so a dedicated mutation for creating a full cart is not needed.
   */
  createFullCart: CreateFullCartResponse;
  /** Accepts an encoded payload and returns a payment token for use with payment authorization */
  createPaymentToken: CreatePaymentTokenResponse;
  /** Storefront operation to save a new payment method to the authenticated user's profile */
  createSavedPaymentMethod: CreateSavedPaymentMethodResponse;
  /**
   * Deactivates the account of the current customer. Intended to be called from front-end systems when a customer self-selects to close their brand account.
   * It clears PII of the customer so that customer no longer able to log in or to access their account information accumulated up to the point of removal.
   * User may register with information that was previously attributed to a customer that was deactivated (f.e. email), but will not have access to account history.
   */
  deactivateAccount: DeactivateAccountResponse;
  /** Storefront operation to delete a payment method from the authenticated user's profile */
  deleteSavedPaymentMethod: DeleteSavedPaymentMethodResponse;
  /** Forces the resolution of a pending authorization leading to either an approval or decline authorization. Must be used only when the 3DS challenge process gets interrupted on the client side */
  forcePendingAuthorizationResolution: ForcePendingAuthorizationResolutionResponse;
  /** Assign store, occasion, or requested time to the cart */
  localizeCart: LocalizeCartResponse;
  /** Purchase a gift card using a customer's payment method and save to their account */
  purchaseGiftCardToAccount: PurchaseGiftCardToAccountResponse;
  /**
   * Return the customer's loyalty offer associated with the reward, assuming the user has enough points
   * @deprecated to be replaced by redeemLoyaltyRewardOffer. Start Date: 2024-07-31 End Date: 2025-01-31
   */
  redeemLoyaltyReward: RedeemLoyaltyRewardResponse;
  /** Return the customer's loyalty offer associated with the reward, assuming the user has enough points */
  redeemLoyaltyRewardOffer: RedeemLoyaltyRewardOfferResponse;
  /**
   * Burn points immediately for redeeming a digital code or physical merchandise
   * Brands are expected to listen to the points_burned event with this rewardId
   * And send the digital code or ship the physical product to the customer
   */
  redeemLoyaltyRewardProduct: RedeemLoyaltyRewardProductResponse;
  /** Refresh a payment session if the payment processor supports it. Returns session details and updated configuration for use in client SDKs */
  refreshPaymentSession: RefreshPaymentSessionResponse;
  /** Remove payment tokens from the cart. */
  removeCartPayments: RemoveCartPaymentsResponse;
  /** Removes a favorite item */
  removeFavoriteItem: RemoveFavoriteItemResponse;
  /** Removes a favorite order */
  removeFavoriteOrder: RemoveFavoriteOrderResponse;
  /** Removes a favorite store */
  removeFavoriteStore: RemoveFavoriteStoreResponse;
  /** Remove items from the cart. */
  removeLineItemsFromCart: RemoveLineItemsFromCartResponse;
  /**
   * Remove metafields from the cart.
   * This will always return a success, even if the metafield being removed wasn't in the cart so
   * that a missing metafield won't prevent other metafields from being removed.
   */
  removeMetafieldsFromCart: RemoveMetafieldsFromCartResponse;
  /** Remove Loyalty Offer from the Cart. */
  removeOfferFromCart: RemoveOfferFromCartResponse;
  /** Mutation to remove passkey. */
  removePasskey: RemovePasskeyResponse;
  /** Remove promo code from cart. */
  removePromoCodeFromCart: RemovePromoCodeFromCartResponse;
  /**
   * Storefront operation to rename a payment method for the authenticated user
   * @deprecated Use updateSavedPaymentMethod
   */
  renameSavedPaymentMethod: RenameSavedPaymentMethodResponse;
  /**
   * Storefront mutation for a customer to initiate change of the primary identifier (email or phone, depending on customer profile requirements set for particular org).
   * This differs from updating email or phone by updateProfile, cause updateProfile will disallow update for the field being identifier and only updates non-unique fields
   */
  requestIdentifierChange: RequestIdentifierChangeResponse;
  /** Mutation for a customer to initiate verification of own identifier (email or phone, depending on customer profile requirements set for particular org). */
  requestIdentifierVerification: RequestIdentifierVerificationResponse;
  /** Mutation to start assertion ceremony */
  requestPasskeyAuthentication: RequestPasskeyAuthenticationResponse;
  /** Mutation to start the attestation ceremony */
  requestPasskeySetup: RequestPasskeySetupResponse;
  /** Storefront mutation that initiates reauthentication flow (webview) */
  requestReauthentication: RequestReauthenticationResponse;
  /** Reset the cart by creating a new, empty unlocalized cart */
  resetCart: ResetCartResponse;
  /** Add or update a donation for the specified benaficiary */
  setCartDonation: SetCartDonationResponse;
  /**
   * To set the customer's handoff mode, ensure that the handoff mode has been enabled for the store occasion
   * prior to setting it, if the handoff mode is not enabled, or if the cart is not localized, the data will still be saved.
   * However, the cart will have CartHandoffModeNotEnabledForOccasion orderability conflict
   * To Eliminate the handoff mode from the cart, submit the input with {mode:null}
   */
  setCartHandoffMode: SetCartHandoffModeResponse;
  /** Storefront operation to set a payment method as default for the authenticated user */
  setDefaultSavedPaymentMethod: SetDefaultSavedPaymentMethodResponse;
  /** Setup fraud protection for a payment session. Returns configuration data for client sdk */
  setupPaymentFraudProtection: SetupPaymentFraudProtectionResponse;
  /** Some challenges need to be completed within certain time frames. So in order for a customer to track their progress against the deadline, they first need to indicate when they are ready to begin */
  startLoyaltyChallenge: StartLoyaltyChallengeResponse;
  /** Invite a friend to create an account */
  submitLoyaltyReferral: SubmitLoyaltyReferralResponse;
  submitOrder: SubmitOrderResponse;
  /**
   * Mark a cart as surrendered so that it can be reassigned to a different customer.
   *
   * Primary use case will be to transfer carts from guest accounts to logged in account. The guest account auth token
   * must be used to mark the cart as Surrendered so that the customer account can claim the cart.
   */
  surrenderCart: SurrenderCartResponse;
  /** Add or update order recipient information */
  updateCartOrderRecipient: UpdateCartOrderRecipientResponse;
  /**
   * Add or update payments in the cart. Calling this mutation will trigger payment related validations,
   * which may cause an Orderable Cart to be Unorderable.
   *
   * Passed in values will upsert existing ones based on payment method/token string.
   * Null values will delete existing values; undefined fields will leave current values as-is.
   */
  updateCartPayments: UpdateCartPaymentsResponse;
  /** Add or update the tip in the cart */
  updateCartTip: UpdateCartTipResponse;
  /** Updates a customer's address by id */
  updateCustomerAddress: UpdateCustomerAddressResponse;
  /** Updates the name of a favorite item. Valid payload will be used for update regardless of wether it contains any changed value */
  updateFavoriteItem: UpdateFavoriteItemResponse;
  /** Updates the name of a favorite order. Valid payload will be used for update regardless of wether it contains any changed value */
  updateFavoriteOrder: UpdateFavoriteOrderResponse;
  /** Updates the name of a favorite store. Valid payload will be used for update regardless of wether it contains any changed value */
  updateFavoriteStore: UpdateFavoriteStoreResponse;
  /** Update items already in the cart. */
  updateLineItemsInCart: UpdateLineItemsInCartResponse;
  /** Update own marketing preferences */
  updateMarketingPreferences: UpdateMarketingPreferencesResponse;
  /**
   * Update metafields in the cart.
   * Metafields will be applied in array order.  If duplicate namespace/key combinations are
   * passed in or match metafields already in the cart, the duplicate will overwrite the
   * previous value
   */
  updateMetafieldsInCart: UpdateMetafieldsInCartResponse;
  /** Update a payment session. Returns a token, session details, and optionally, the configuration data for client sdk */
  updatePaymentSession: UpdatePaymentSessionResponse;
  /**
   * Updates a customer's profile information
   * Customer is only allowed to update a subset of their profile information
   * Valid payload will be used for update regardless of wether it contains any changed value
   */
  updateProfile: UpdateProfileResponse;
  /** Update a payment method for the authenticated user from storefront */
  updateSavedPaymentMethod: UpdateSavedPaymentMethodResponse;
  /** Mutation to perform verify registration response (complete attestation ceremony) */
  verifyPasskeySetup: VerifyPasskeySetupResponse;
};


export type MutationAddExtraOrderTipArgs = {
  input: AddExtraOrderTipInput;
};


export type MutationAddFavoriteItemArgs = {
  input: AddFavoriteItemInput;
};


export type MutationAddFavoriteOrderArgs = {
  input: AddFavoriteOrderInput;
};


export type MutationAddFavoriteStoreArgs = {
  input: AddFavoriteStoreInput;
};


export type MutationAddFundsToGiftCardArgs = {
  input: AddFundsToGiftCardInput;
};


export type MutationAddLineItemsToCartArgs = {
  input: AddLineItemsToCartInput;
};


export type MutationApplyOfferToCartArgs = {
  input: ApplyOfferToCartInput;
};


export type MutationApplyPromoCodeToCartArgs = {
  input: ApplyPromoCodeToCartInput;
};


export type MutationBeginCardCaptureArgs = {
  input: BeginCardCaptureInput;
};


export type MutationBeginCartPaymentSessionArgs = {
  input: BeginCartPaymentSessionInput;
};


export type MutationBeginPaymentSessionArgs = {
  input: BeginPaymentSessionInput;
};


export type MutationCancelOwnOrderArgs = {
  input: CancelOwnOrderInput;
};


export type MutationClaimAllLoyaltyOffersArgs = {
  input: ClaimAllLoyaltyOffersInput;
};


export type MutationClaimCartArgs = {
  input: ClaimCartInput;
};


export type MutationClaimLoyaltyOfferArgs = {
  input: ClaimLoyaltyOfferInput;
};


export type MutationConfirmIdentifierChangeArgs = {
  input: ConfirmIdentifierChangeInput;
};


export type MutationConfirmIdentifierVerificationArgs = {
  input: ConfirmIdentifierVerificationInput;
};


export type MutationCreateFullCartArgs = {
  input: CreateFullCartInput;
};


export type MutationCreatePaymentTokenArgs = {
  input: CreatePaymentTokenInput;
};


export type MutationCreateSavedPaymentMethodArgs = {
  input: CreateSavedPaymentMethodInput;
};


export type MutationDeleteSavedPaymentMethodArgs = {
  input: DeleteSavedPaymentMethodInput;
};


export type MutationForcePendingAuthorizationResolutionArgs = {
  input: ForcePendingAuthorizationResolutionInput;
};


export type MutationLocalizeCartArgs = {
  input: LocalizeCartInput;
};


export type MutationPurchaseGiftCardToAccountArgs = {
  input: PurchaseGiftCardToAccountInput;
};


export type MutationRedeemLoyaltyRewardArgs = {
  input: RedeemLoyaltyRewardInput;
};


export type MutationRedeemLoyaltyRewardOfferArgs = {
  input: RedeemLoyaltyRewardOfferInput;
};


export type MutationRedeemLoyaltyRewardProductArgs = {
  input: RedeemLoyaltyRewardProductInput;
};


export type MutationRefreshPaymentSessionArgs = {
  input: RefreshPaymentSessionInput;
};


export type MutationRemoveCartPaymentsArgs = {
  input: RemoveCartPaymentsInput;
};


export type MutationRemoveFavoriteItemArgs = {
  input: RemoveFavoriteItemInput;
};


export type MutationRemoveFavoriteOrderArgs = {
  input: RemoveFavoriteOrderInput;
};


export type MutationRemoveFavoriteStoreArgs = {
  input: RemoveFavoriteStoreInput;
};


export type MutationRemoveLineItemsFromCartArgs = {
  input: RemoveLineItemsFromCartInput;
};


export type MutationRemoveMetafieldsFromCartArgs = {
  input: RemoveMetafieldsFromCartInput;
};


export type MutationRemoveOfferFromCartArgs = {
  input: RemoveOfferFromCartInput;
};


export type MutationRemovePasskeyArgs = {
  input: RemovePasskeyInput;
};


export type MutationRemovePromoCodeFromCartArgs = {
  input: RemovePromoCodeFromCartInput;
};


export type MutationRenameSavedPaymentMethodArgs = {
  input: RenameSavedPaymentMethodInput;
};


export type MutationRequestIdentifierChangeArgs = {
  input: RequestIdentifierChangeInput;
};


export type MutationRequestIdentifierVerificationArgs = {
  input: RequestIdentifierVerificationInput;
};


export type MutationRequestPasskeyAuthenticationArgs = {
  input: RequestPasskeyAuthenticationInput;
};


export type MutationRequestPasskeySetupArgs = {
  input: RequestPasskeySetupInput;
};


export type MutationResetCartArgs = {
  input?: ResetCartInput;
};


export type MutationSetCartDonationArgs = {
  input: SetCartDonationInput;
};


export type MutationSetCartHandoffModeArgs = {
  input: SetCartHandoffModeInput;
};


export type MutationSetDefaultSavedPaymentMethodArgs = {
  input: SetDefaultSavedPaymentMethodInput;
};


export type MutationSetupPaymentFraudProtectionArgs = {
  input: SetupPaymentFraudProtectionInput;
};


export type MutationStartLoyaltyChallengeArgs = {
  input: StartLoyaltyChallengeInput;
};


export type MutationSubmitLoyaltyReferralArgs = {
  input: SubmitLoyaltyReferralInput;
};


export type MutationSubmitOrderArgs = {
  input: SubmitOrderInput;
};


export type MutationSurrenderCartArgs = {
  input?: SurrenderCartInput;
};


export type MutationUpdateCartOrderRecipientArgs = {
  input: UpdateCartOrderRecipient;
};


export type MutationUpdateCartPaymentsArgs = {
  input: UpdateCartPaymentsInput;
};


export type MutationUpdateCartTipArgs = {
  input: UpdateCartTipInput;
};


export type MutationUpdateCustomerAddressArgs = {
  input: UpdateCustomerAddressInput;
};


export type MutationUpdateFavoriteItemArgs = {
  input: UpdateFavoriteItemInput;
};


export type MutationUpdateFavoriteOrderArgs = {
  input: UpdateFavoriteOrderInput;
};


export type MutationUpdateFavoriteStoreArgs = {
  input: UpdateFavoriteStoreInput;
};


export type MutationUpdateLineItemsInCartArgs = {
  input: UpdateLineItemsInCartInput;
};


export type MutationUpdateMarketingPreferencesArgs = {
  input: UpdateMarketingPreferencesInput;
};


export type MutationUpdateMetafieldsInCartArgs = {
  input: UpdateMetafieldsInCartInput;
};


export type MutationUpdatePaymentSessionArgs = {
  input: UpdatePaymentSessionInput;
};


export type MutationUpdateProfileArgs = {
  input: UpdateProfileInput;
};


export type MutationUpdateSavedPaymentMethodArgs = {
  input: UpdateSavedPaymentMethodInput;
};


export type MutationVerifyPasskeySetupArgs = {
  input: VerifyPasskeySetupInput;
};

/** Response when no product or bundle line items are provided for a favorite order */
export type NoFavoriteOrderLineItemsError = Error & {
  __typename?: 'NoFavoriteOrderLineItemsError';
  /** Error message */
  message: Scalars['String']['output'];
};

/**
 * Store does not have a Menu. Since this would block localization, this represents a store update has occurred.
 * Prompt Customer to Relocalize to New STORE.
 */
export type NoMenuForStore = OrderabilityConflict & {
  __typename?: 'NoMenuForStore';
  message: Scalars['String']['output'];
  store: Store;
};

export type NoMenuForStoreError = Error & {
  __typename?: 'NoMenuForStoreError';
  message: Scalars['String']['output'];
  store: Store;
};

/** Represents an error when no non-expired challenge exists */
export type NoPasskeyChallengeError = Error & {
  __typename?: 'NoPasskeyChallengeError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

/** Represents an error when no passkey exists for the customer; occurs during requestPasskeyAuthentication; requires setup flow be completed first */
export type NoPasskeyError = Error & {
  __typename?: 'NoPasskeyError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

export type Node = {
  id: Scalars['ID']['output'];
};

/** Node Not Found Error type */
export type NodeNotFoundError = Error & {
  __typename?: 'NodeNotFoundError';
  /** The ID of the node that was not found. */
  id: Scalars['ID']['output'];
  /** A message describing the error. */
  message: Scalars['String']['output'];
};

export type NonExistentBundleChoice = {
  __typename?: 'NonExistentBundleChoice';
  choiceCode: Scalars['ExternalID']['output'];
  configuredProduct: NonExistentConfiguredProduct;
};

/** A bundle in the cart that does not exist on the menu */
export type NonExistentBundleLineItem = CartLineItem & {
  __typename?: 'NonExistentBundleLineItem';
  /** Brand Specific Data added to the line item */
  allMetafields: Array<Metafield>;
  /** The configuration of the bundle that the customer is ordering */
  configuredBundle: NonExistentConfiguredBundle;
  /** The ID of the line item */
  lineItemId: Scalars['UUID']['output'];
  /**
   * Loyalty Offers applied to the line item
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer next in Promotions array instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  /** The name of the product or bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the line item prior to promotions & overrides being applied */
  originalPrice: Money;
  /** The amount the customer owes for a lineItem, fee, or subtotal overrided directly by brands. */
  override?: Maybe<CartLineItemOverride>;
  /** The final price of the line item */
  price: Money;
  /** Promotion requirements using instances of this line item */
  promotionRequiredItems: Array<CartLineItemPromotionRequiredItem>;
  /** Promotions Applied to instances of the line item */
  promotions: Array<CartLineItemPromotion>;
  /** How many of this line item the customer is ordering */
  quantity: Scalars['Int']['output'];
  /** Instructions left by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

export type NonExistentConfiguredBundle = {
  __typename?: 'NonExistentConfiguredBundle';
  bundleCode: Scalars['ExternalID']['output'];
  configuredChoices: Array<NonExistentBundleChoice>;
};

export type NonExistentConfiguredProduct = {
  __typename?: 'NonExistentConfiguredProduct';
  productCode: Scalars['ExternalID']['output'];
  selectedModifiers: Array<SparseSelectedModifierSlot>;
  variantCode: Scalars['ExternalID']['output'];
};

/** An product in the cart that does not exist on the menu */
export type NonExistentProductLineItem = CartLineItem & {
  __typename?: 'NonExistentProductLineItem';
  /** Brand Specific Data added to the line item */
  allMetafields: Array<Metafield>;
  /** The configuration of the product that the customer is ordering */
  configuredProduct: NonExistentConfiguredProduct;
  /** The ID of the line item */
  lineItemId: Scalars['UUID']['output'];
  /**
   * Loyalty Offers applied to the line item
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer next in Promotions array instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  /** The name of the product or bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the line item prior to promotions & overrides being applied */
  originalPrice: Money;
  /** The amount the customer owes for a lineItem, fee, or subtotal overrided directly by brands. */
  override?: Maybe<CartLineItemOverride>;
  /** The final price of the line item */
  price: Money;
  /** Promotion requirements using instances of this line item */
  promotionRequiredItems: Array<CartLineItemPromotionRequiredItem>;
  /** Promotions Applied to instances of the line item */
  promotions: Array<CartLineItemPromotion>;
  /** How many of this line item the customer is ordering */
  quantity: Scalars['Int']['output'];
  /** Instructions left by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** The available methods used in determining whether an occasion can be fulfilled. */
export enum OccasionLocalizationMethod {
  /** Denotes that the occasion can only be fulfilled within a distance from the location. */
  Distance = 'DISTANCE',
  /** Denotes that the occasion can only be fulfilled in specific areas. */
  Zone = 'ZONE'
}

/** The occasion and time frame for a schedule. */
export type OccasionTimeFrame = {
  __typename?: 'OccasionTimeFrame';
  /** The occasion for the schedule. */
  occasion: DiningOccasion;
  /** The time frame for the schedule. */
  timeFrame: TimeFrame;
};

/** LoyaltyOfferId being removed was not found in the cart */
export type OfferNotFoundInCartError = Error & {
  __typename?: 'OfferNotFoundInCartError';
  cart: Cart;
  loyaltyOfferId: Scalars['ExternalID']['output'];
  message: Scalars['String']['output'];
};

/** A OptionType represents a single configuration for the product. */
export type OptionType = {
  __typename?: 'OptionType';
  /** The brand tags associated with this option type */
  brandTags: Array<Scalars['String']['output']>;
  /** The customer-facing display name of the product option. */
  name?: Maybe<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the product option. Must be unique to the menu. */
  optionTypeCode: Scalars['ExternalID']['output'];
  /** The list of different choices in the product option. */
  values: Array<OptionValue>;
};

/** An OptionValue represents a single option. */
export type OptionValue = HasMetafields & {
  __typename?: 'OptionValue';
  /**
   * Indicate if this option value has been flagged blackout for this store. Blacked out items are those that are removed from sale by store management for operational reasons.
   * @deprecated Use 'blackoutExpiry' instead. If blackoutExpiry is null, the option value is not in black out.
   */
  blackout: Scalars['Boolean']['output'];
  /** The time at which 'blackout' will expire. If null, the option value is not in black out. */
  blackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier defined by the brand for this option value */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this option value */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this option value */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Brand-specified tags for this option value. */
  brandTags: Array<Scalars['String']['output']>;
  /** The images of the option value. */
  images: Array<Image>;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The customer-facing display name of the option value. */
  name?: Maybe<Scalars['String']['output']>;
  /**
   * The product option that the option value belongs to.
   * @deprecated ProductVariant.selectedOptionValues allows to query the OptionType that is in relation to the OptionValue being queried for. Use ProductVariant.selectedOptionValues.optionType instead
   */
  option: OptionType;
  /** The brand-provided, stable identifier for the option value. Must be unique to the menu. */
  optionValueCode: Scalars['ExternalID']['output'];
  /** The primary image of the option value. */
  primaryImage?: Maybe<Image>;
};


/** An OptionValue represents a single option. */
export type OptionValueMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** An OptionValue represents a single option. */
export type OptionValueMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A union of types representing an Order */
export type Order = CustomerOrder | ExternalOrder | InStoreOrder | LegacyOrder;

/** Pending native authorization details specific to the Adyen payment processor. */
export type OrderAdyenPendingNativeAuthorizationData = {
  __typename?: 'OrderAdyenPendingNativeAuthorizationData';
  /** A token needed to authorize a payment. */
  authorisationToken?: Maybe<Scalars['String']['output']>;
  /** Payment authorization transaction identifier. */
  authorizationId: Scalars['String']['output'];
  /** Encoded payment data */
  paymentData?: Maybe<Scalars['String']['output']>;
  /** Specifies the payment method. */
  paymentMethodType?: Maybe<Scalars['String']['output']>;
  /** The reason as to why this authorization is pending. */
  pendingReason: Scalars['String']['output'];
  /** A subtype of the token. */
  subtype?: Maybe<Scalars['String']['output']>;
  /** A token to pass to the 3DS2 Component to get the fingerprint. */
  token?: Maybe<Scalars['String']['output']>;
  /** Action to be taken for completing the payment. */
  type?: Maybe<Scalars['String']['output']>;
  /** Specifies the URL to redirect to. */
  url?: Maybe<Scalars['String']['output']>;
};

/** Pending redirect authorization details specific to the Adyen payment processor. */
export type OrderAdyenPendingRedirectAuthorizationData = {
  __typename?: 'OrderAdyenPendingRedirectAuthorizationData';
  /** Payment authorization transaction identifier. */
  authorizationId: Scalars['String']['output'];
  /** When the redirect URL must be accessed via POST, use this data to post to the redirect URL. */
  data?: Maybe<OrderAdyenPendingRedirectAuthorizationDataPayload>;
  /** Specifies the HTTP method, for example GET or POST. */
  method?: Maybe<Scalars['String']['output']>;
  /** Specifies the payment method. */
  paymentMethodType?: Maybe<Scalars['String']['output']>;
  /** The reason as to why this authorization is pending. */
  pendingReason: Scalars['String']['output'];
  /** Action to be taken for completing the payment. */
  type?: Maybe<Scalars['String']['output']>;
  /** Specifies the URL to redirect to. */
  url?: Maybe<Scalars['String']['output']>;
};

/** Pending redirect authorization payload to send as part of redirect for Adyen payment processor. */
export type OrderAdyenPendingRedirectAuthorizationDataPayload = {
  __typename?: 'OrderAdyenPendingRedirectAuthorizationDataPayload';
  /** Merchant Data (MD) used in the redirect process. */
  MD?: Maybe<Scalars['String']['output']>;
  /** Payment Authentication Request (PaReq) used in the redirect process. */
  PaReq?: Maybe<Scalars['String']['output']>;
};

export type OrderAgreementsInput = {
  coppaAgreement: Scalars['Boolean']['input'];
};

/** An applied fee-level promotion */
export type OrderAppliedFeePromotion = OrderAppliedPromotion & {
  __typename?: 'OrderAppliedFeePromotion';
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['String']['output']>;
  /** The promotion description */
  description?: Maybe<Scalars['String']['output']>;
  /** The effect of the promotion instance. */
  effect: CartBelowLineItemPromotionPricingEffect;
  /** The fee type */
  feeType: FeeType;
  /** Associated loyalty offers */
  loyaltyOffers: Array<OrderFeeLevelLoyaltyOffer>;
  /** The name of the promotion */
  name: Scalars['String']['output'];
  /** The total promotion amount */
  promotionAmount?: Maybe<Money>;
  /** Whether the promotion is removable */
  removable: Scalars['Boolean']['output'];
  /** Whether the promotion is satisfied */
  satisfied: Scalars['Boolean']['output'];
};

/** A Promotion Effect that has been applied to a fee */
export type OrderAppliedFeePromotionEffect = OrderAppliedPromotionEffect & {
  __typename?: 'OrderAppliedFeePromotionEffect';
  /** The possible pricing effects a Promotion may have */
  effect: CartBelowLineItemPromotionPricingEffect;
  /** Fee Type */
  feeType: FeeType;
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** An applied item-level promotion */
export type OrderAppliedLineItemLevelPromotion = OrderAppliedPromotion & {
  __typename?: 'OrderAppliedLineItemLevelPromotion';
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['String']['output']>;
  /** The promotion description */
  description?: Maybe<Scalars['String']['output']>;
  /** The effect of the promotion instance. */
  effect: CartItemLevelPromotionPricingEffect;
  /**
   * The associated line items
   * @deprecated Will be deprecated in favor of using the top-level fields
   */
  lineItems: Array<OrderLineItem>;
  /** Associated loyalty offers */
  loyaltyOffers: Array<OrderItemLevelLoyaltyOffer>;
  /** The name of the promotion */
  name: Scalars['String']['output'];
  /** The total promotion amount */
  promotionAmount?: Maybe<Money>;
  /** Whether the promotion is removable */
  removable: Scalars['Boolean']['output'];
  /** Whether the promotion is satisfied */
  satisfied: Scalars['Boolean']['output'];
};

/** A Promotion Effect that has been applied to a line item */
export type OrderAppliedLineItemLevelPromotionEffect = OrderAppliedPromotionEffect & {
  __typename?: 'OrderAppliedLineItemLevelPromotionEffect';
  /** The possible pricing effects a Promotion may have at the item level */
  effect: CartItemLevelPromotionPricingEffect;
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** Position in the order */
  lineItemInstanceId: Scalars['ID']['output'];
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** Applied loyalty offers */
export type OrderAppliedLoyalty = {
  __typename?: 'OrderAppliedLoyalty';
  /**
   * Applied loyalty offers
   * @deprecated DEPRECATED! Will be replaced by offers
   */
  loyaltyOffers: Array<OrderLoyaltyOffer>;
  /** Loyalty Offers that have been applied */
  offers: Array<OrderAppliedLoyaltyOffer>;
};

/** Loyalty Offers that have been applied */
export type OrderAppliedLoyaltyOffer = {
  __typename?: 'OrderAppliedLoyaltyOffer';
  /** Categories the offer belongs to */
  categories: Array<Scalars['String']['output']>;
  /** The description of the offer */
  description?: Maybe<Scalars['String']['output']>;
  /** Offer Details */
  details?: Maybe<Scalars['String']['output']>;
  /** The url of the image */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** The id of the offer */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** The id of the reward used for this offer */
  loyaltyRewardId?: Maybe<Scalars['ExternalID']['output']>;
  /** Any metadata associated with the offer */
  metadata?: Maybe<Scalars['String']['output']>;
  /** The loyalty metric type */
  metricType: LoyaltyMetricType;
  /** The loyalty metric value */
  metricValue: Scalars['NonNegativeInt']['output'];
  /** The Promotion associated with this offer */
  promotion: OrderPromotion;
  /** The url of the thumbnail */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** The title of the offer */
  title?: Maybe<Scalars['String']['output']>;
};

/** An applied order-level promotion */
export type OrderAppliedOrderLevelPromotion = OrderAppliedPromotion & {
  __typename?: 'OrderAppliedOrderLevelPromotion';
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['String']['output']>;
  /** The promotion description */
  description?: Maybe<Scalars['String']['output']>;
  /** The effect of the promotion instance. */
  effect: CartOrderLevelPromotionPricingEffect;
  /** Associated loyalty offers */
  loyaltyOffers: Array<OrderOrderLevelLoyaltyOffer>;
  /** The name of the promotion */
  name: Scalars['String']['output'];
  /** The total promotion amount */
  promotionAmount?: Maybe<Money>;
  /** Whether the promotion is removable */
  removable: Scalars['Boolean']['output'];
  /** Whether the promotion is satisfied */
  satisfied: Scalars['Boolean']['output'];
};

/** A Promotion Effect that has been applied to the subtotal */
export type OrderAppliedOrderLevelPromotionEffect = OrderAppliedPromotionEffect & {
  __typename?: 'OrderAppliedOrderLevelPromotionEffect';
  /** The possible pricing effects a Promotion may have at the order level */
  effect: CartOrderLevelPromotionPricingEffect;
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** An Promotion that was applied to the order. */
export type OrderAppliedPromotion = {
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['String']['output']>;
  /** The promotion description. */
  description?: Maybe<Scalars['String']['output']>;
  /** Associated loyalty offers. */
  loyaltyOffers: Array<OrderLoyaltyOffer>;
  /** The name of the promotion. */
  name: Scalars['String']['output'];
  /** The total promotion amount. */
  promotionAmount?: Maybe<Money>;
  /** Whether the promotion is removable. */
  removable: Scalars['Boolean']['output'];
  /** Whether the promotion is satisfied. */
  satisfied: Scalars['Boolean']['output'];
};

/** An Effect of a Promotion that has been applied to the order */
export type OrderAppliedPromotionEffect = {
  /** The amount of promotion adjustments due to this effect */
  promotionAmount: Money;
};

/** The impact of any loyalty offers on the customer's loyalty profile */
export type OrderAuthorizeLoyaltyMetrics = {
  __typename?: 'OrderAuthorizeLoyaltyMetrics';
  /** Authorized loyalty points that will be affected */
  points?: Maybe<OrderAuthorizeLoyaltyMetricsValue>;
};

/** The impact of any loyalty offers on loyalty points */
export type OrderAuthorizeLoyaltyMetricsValue = {
  __typename?: 'OrderAuthorizeLoyaltyMetricsValue';
  /** Burned loyalty points */
  burned: Scalars['NonNegativeInt']['output'];
  /** Earned loyalty points */
  earned: Scalars['NonNegativeInt']['output'];
  /** List of sources that contributed to the total amount of points earned. */
  earnedSources: Array<OrderLoyaltyMetricSource>;
};

/** The below-line item data for an order */
export type OrderBelowLineItems = {
  __typename?: 'OrderBelowLineItems';
  /** The array of donations */
  donations: Array<OrderDonation>;
  /** The customer gratuity that was appended to the order after being placed. */
  extraTips: Array<ExtraOrderTip>;
  /** The fees applied to the order */
  fees: Array<Maybe<OrderFee>>;
  /** Amount of the fee prior to any price adjustments */
  originalSubtotal: Money;
  /** The customer gratuity when the order was placed. */
  originalTip?: Maybe<Money>;
  /** The sum total of the line items before taxes and fees and after discounts */
  subtotal: Money;
  /** The taxes applied to the order */
  taxes: Array<OrderTax>;
  /** The customer gratuity. This will be the summation of the original tip amount and any extra order tip amounts appended to the order. */
  tip?: Maybe<Money>;
  /**
   * The total discount applied to the order
   * @deprecated This can be derived from originalSubtotal - subtotal
   */
  totalPromotionValue: Money;
};

/** The brand related data needed for the order. */
export type OrderBrandData = {
  __typename?: 'OrderBrandData';
  /** The delivery driver that will be delivering the order. */
  deliveryDriver?: Maybe<OrderDeliveryDriver>;
  /** The delivery eta in seconds. */
  deliveryEta?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** The delivery provider that will be picking up the order. */
  deliveryProvider?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The delivery tracking url. */
  deliveryTrackingUrl?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The estimated time of when the order will be ready. */
  estimatedReadyTime?: Maybe<Scalars['DateTime']['output']>;
  /** The status name. */
  status?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The timestamp of when updated. */
  updatedAt: Scalars['DateTime']['output'];
};

/** Sparse Bundle data */
export type OrderBundle = {
  __typename?: 'OrderBundle';
  /** The brand-specified code for this bundle */
  bundleCode: Scalars['ExternalID']['output'];
  /** The categories this bundle is part of */
  categories: Array<OrderCategory>;
  /** The name of the bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the bundle */
  price?: Maybe<Money>;
  /** Pricing mode for the bundle */
  pricingMode?: Maybe<OrderBundlePricingMode>;
  /** Primary image for the order bundle */
  primaryImage?: Maybe<Image>;
  /** Slug defined by the brand for this bundle */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** Sparse bundle data */
export type OrderBundleChoice = {
  __typename?: 'OrderBundleChoice';
  /** The choice code */
  choiceCode: Scalars['ExternalID']['output'];
};

/** Order Bundle Product Line Item instance */
export type OrderBundleLineItem = OrderLineItem & {
  __typename?: 'OrderBundleLineItem';
  /** Metadata on the Cart bundle product line item instance */
  allMetafields: Array<Metafield>;
  /**
   * Product arranged, set up and prepared to fit a specific customer use needs
   * @deprecated Will be replaced by orderConfiguredBundle
   */
  configuredBundle: ConfiguredBundle;
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** Loyalty Offers */
  loyaltyOffers: Array<OrderItemLevelLoyaltyOffer>;
  /** Product name */
  name: Scalars['String']['output'];
  /** Order Configured Bundle */
  orderConfiguredBundle: OrderConfiguredBundle;
  /** A monetary value in a specific currency */
  originalPrice: Money;
  /** Override the amount for a lineItem, fee, or subtotal */
  override?: Maybe<OrderLineItemOverride>;
  /** Line Item price */
  price: Money;
  /** Line Item Instance used to satisfy an Item Presence Requirement */
  promotionRequiredItems: Array<OrderLineItemPromotionRequiredItem>;
  /** Promotions associated to a lineItem */
  promotions: Array<OrderLineItemPromotion>;
  /** LineItem quantity */
  quantity: Scalars['Int']['output'];
  /** Special Instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** The pricing mode for a bundle */
export enum OrderBundlePricingMode {
  /** Allows a choice to inherit the price of the selected variant */
  ConfiguredChoicePricing = 'CONFIGURED_CHOICE_PRICING',
  /** Discounts the cheapest selection by a given percent */
  DiscountCheapestSelectionPercentOff = 'DISCOUNT_CHEAPEST_SELECTION_PERCENT_OFF',
  /** Discounts the cheapest selection to a given fixed amount */
  DiscountCheapestSelectionSetFixed = 'DISCOUNT_CHEAPEST_SELECTION_SET_FIXED',
  /** Uses the fixed price */
  Fixed = 'FIXED',
  /** Time-based pricing */
  TimeBasedBundlePricing = 'TIME_BASED_BUNDLE_PRICING'
}

/** Sparse data for a product category */
export type OrderCategory = {
  __typename?: 'OrderCategory';
  /** The category's brand-specified code */
  categoryCode: Scalars['ExternalID']['output'];
};

/** A selected bundle configuration */
export type OrderConfiguredBundle = {
  __typename?: 'OrderConfiguredBundle';
  /**
   * The associated Bundle
   * @deprecated Will be replaced by orderBundle
   */
  bundle: Bundle;
  /**
   * The configured bundle choices
   * @deprecated Will be replaced by orderConfiguredChoices
   */
  configuredChoices: Array<ConfiguredBundleChoice>;
  /** Sparse Bundle data */
  orderBundle: OrderBundle;
  /** The configured bundle choices */
  orderConfiguredChoices: Array<OrderConfiguredBundleChoice>;
};

/** A configured bundle choice */
export type OrderConfiguredBundleChoice = {
  __typename?: 'OrderConfiguredBundleChoice';
  /** The upcharge attributable to the choice variant only (choice upcharge or variant price, excluding modifiers) */
  basePrice?: Maybe<Money>;
  /** The choice associated with this configuration */
  choice: BundleChoice;
  /**
   * The selected configuration for the product
   * @deprecated Will be replaced by orderConfiguredProduct
   */
  configuredProduct: ConfiguredProduct;
  /**
   * For Deal-Based Pricing Modes: how much the upcharge was reduced.
   * For SINGLE SELECTION deals, discount amount is applied to a selectedQuantity of 1.
   * This will be null for bundles with FIXED pricing mode
   */
  discountAmount?: Maybe<Money>;
  /** The choice associated with this configuration */
  orderChoice: OrderBundleChoice;
  /** The selected configuration for the product */
  orderConfiguredProduct: OrderConfiguredProduct;
  /** How many of this choice configuration the customer is ordering. */
  selectedQuantity: Scalars['PositiveInt']['output'];
  /** The special instructions for this choice */
  specialInstructions?: Maybe<Scalars['String']['output']>;
  /** The total upcharge for this choice configuration, including modifiers, deal-based discounts, and selectedQuantity */
  totalUpcharge?: Maybe<Money>;
  /** The upcharge attributable to the choice variant (base price + slot/modifier prices) before discounts are applied */
  upcharge?: Maybe<Money>;
};

/** The selected configuration for the product */
export type OrderConfiguredProduct = {
  __typename?: 'OrderConfiguredProduct';
  /** The name of the product */
  name: Scalars['String']['output'];
  /** Sparse product data */
  orderProduct: OrderProduct;
  /** Sparse variant data */
  orderVariant?: Maybe<OrderProductVariant>;
  /**
   * The associated `Product` entity
   * @deprecated Will be replaced by orderProduct
   */
  product: Product;
  /** The selected modifiers */
  selectedModifiers: Array<SelectedSlot>;
  /**
   * The selected variant
   * @deprecated Will be replaced by orderVariant
   */
  variant: ProductVariant;
};

/** OrderConnection for pagination. */
export type OrderConnection = {
  __typename?: 'OrderConnection';
  /** A list of edges. */
  edges: Array<OrderEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** The handoff mode for a contactless delivery */
export type OrderContactlessDeliveryHandoffMode = OrderHandoffMode & {
  __typename?: 'OrderContactlessDeliveryHandoffMode';
  /** The selected handoff mode */
  mode: HandoffMode;
};

/** The handoff mode for a counter pickup */
export type OrderCounterPickupHandoffMode = OrderHandoffMode & {
  __typename?: 'OrderCounterPickupHandoffMode';
  /** The selected handoff mode */
  mode: HandoffMode;
};

/** The handoff mode for a curbside delivery */
export type OrderCurbsideVehicleHandoffMode = OrderHandoffMode & {
  __typename?: 'OrderCurbsideVehicleHandoffMode';
  /** Where to put the food */
  foodPlacement?: Maybe<Scalars['String']['output']>;
  /** The selected handoff mode */
  mode: HandoffMode;
  /** The color of the customer's vehicle */
  vehicleColor?: Maybe<Scalars['String']['output']>;
  /** A description of the customer's vehicle */
  vehicleDescription?: Maybe<Scalars['String']['output']>;
};

/** Pending authorization details specific to the Cybersource payment processor. */
export type OrderCybersourcePendingAuthorizationData = {
  __typename?: 'OrderCybersourcePendingAuthorizationData';
  /** JSON Web Token (JWT) used to authenticate with the authentication provider (Cardinal). */
  accessToken: Scalars['String']['output'];
  /** Payment authorization transaction identifier. */
  authorizationId: Scalars['String']['output'];
  /** Size code for iFrame used to challenge customers. */
  challengeWindowSize: Scalars['String']['output'];
  /** The reason as to why this authorization is pending. */
  pendingReason: Scalars['String']['output'];
  /** Fully qualified URL used by merchants to complete the 3DS Secure authentication. */
  stepUpUrl: Scalars['URL']['output'];
};

/** The OrderDeclinedApplePay */
export type OrderDeclinedApplePay = DeclinedPaymentMethod & {
  __typename?: 'OrderDeclinedApplePay';
  /** Amount requested */
  amount: Money;
  /** Any amount uncovered by the provided payment method */
  amountDue?: Maybe<Money>;
  /** The last four digits of the payment method. */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Decline message */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethodType: PaymentMethodType;
  /** Decline status */
  status: PaymentApprovalStatus;
};

/** The OrderDeclinedBankCard */
export type OrderDeclinedBankCard = DeclinedPaymentMethod & {
  __typename?: 'OrderDeclinedBankCard';
  /** Amount requested */
  amount: Money;
  /** Any amount uncovered by the provided payment method */
  amountDue?: Maybe<Money>;
  /** The card type */
  cardType?: Maybe<Scalars['String']['output']>;
  /** The last four digits of the payment method */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Decline message */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethodType: PaymentMethodType;
  /** Decline status */
  status: PaymentApprovalStatus;
};

/** The OrderDeclinedGiftCard */
export type OrderDeclinedGiftCard = DeclinedPaymentMethod & {
  __typename?: 'OrderDeclinedGiftCard';
  /** Amount requested */
  amount: Money;
  /** Any amount uncovered by the provided payment method */
  amountDue?: Maybe<Money>;
  /** The remaining balance available after an operation on a prepaid payment method */
  balance?: Maybe<OrderGiftCardBalance>;
  /** The last four digits of the payment method. */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Decline message */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethodType: PaymentMethodType;
  /** Decline status */
  status: PaymentApprovalStatus;
};

/** The OrderDeclinedGooglePay */
export type OrderDeclinedGooglePay = DeclinedPaymentMethod & {
  __typename?: 'OrderDeclinedGooglePay';
  /** Amount requested */
  amount: Money;
  /** Any amount uncovered by the provided payment method */
  amountDue?: Maybe<Money>;
  /** The last four digits of the payment method. */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Decline message */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethodType: PaymentMethodType;
  /** Decline status */
  status: PaymentApprovalStatus;
};

/** The OrderDeclinedPaypal */
export type OrderDeclinedPaypal = DeclinedPaymentMethod & {
  __typename?: 'OrderDeclinedPaypal';
  /** Amount requested */
  amount: Money;
  /** Any amount uncovered by the provided payment method */
  amountDue?: Maybe<Money>;
  /** The last four digits of the payment method. */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Decline message */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethodType: PaymentMethodType;
  /** Decline status */
  status: PaymentApprovalStatus;
};

/** The OrderDeclinedVenmo */
export type OrderDeclinedVenmo = DeclinedPaymentMethod & {
  __typename?: 'OrderDeclinedVenmo';
  /** Amount requested */
  amount: Money;
  /** Any amount uncovered by the provided payment method */
  amountDue?: Maybe<Money>;
  /** The last four digits of the payment method. */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Decline message */
  message: Scalars['String']['output'];
  /** The payment method */
  paymentMethodType: PaymentMethodType;
  /** Decline status */
  status: PaymentApprovalStatus;
};

/** A customer address */
export type OrderDeliveryAddress = Address & {
  __typename?: 'OrderDeliveryAddress';
  /** The first line of the address. Typically the street address or PO Box number. */
  address1?: Maybe<Scalars['String']['output']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: Maybe<Scalars['String']['output']>;
  /** The name of the city, district, village, or town. */
  city?: Maybe<Scalars['String']['output']>;
  /** The name of the customer's company or organization. */
  company?: Maybe<Scalars['String']['output']>;
  /** The two-letter country of the address. */
  countryCode?: Maybe<CountryCode>;
  /** Instructions for the delivery driver i.e. ring doorbell */
  deliveryInstructions?: Maybe<Scalars['String']['output']>;
  /** The type of location that is used to support additional address info such as dwelling code. */
  locationType?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Formatted using E.164 standard. For example, _+16135551111_. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** The coordinates to pinpoint this address */
  position?: Maybe<GeoJsonPoint>;
  /** The zip or postal code of the address. */
  postalCode?: Maybe<Scalars['PostalCode']['output']>;
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state?: Maybe<Scalars['String']['output']>;
};

/** Delivery driver details. */
export type OrderDeliveryDriver = {
  __typename?: 'OrderDeliveryDriver';
  /** Driver first name. */
  firstName?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Driver last name. */
  lastName?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Driver phone number. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
};

/** A donation made by a customer on an order */
export type OrderDonation = {
  __typename?: 'OrderDonation';
  /** The amount of the donation */
  amount: Money;
  /** The beneficiary of the donation */
  beneficiary?: Maybe<StoreDonationBeneficiary>;
};

/** The handoff mode for a drive thru delivery */
export type OrderDriveThruHandoffMode = OrderHandoffMode & {
  __typename?: 'OrderDriveThruHandoffMode';
  /** The selected handoff mode */
  mode: HandoffMode;
};

/** An edge in a connection. */
export type OrderEdge = {
  __typename?: 'OrderEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<Order>;
};

/** Pending redirect authorization details specific to the Evertec payment processor. */
export type OrderEvertecPendingRedirectAuthorizationData = {
  __typename?: 'OrderEvertecPendingRedirectAuthorizationData';
  /** Payment authorization transaction identifier. */
  authorizationId: Scalars['String']['output'];
  /** The reason as to why this authorization is pending. */
  pendingReason: Scalars['String']['output'];
  /** Url to start Evertec payment process. */
  redirectUrl: Scalars['URL']['output'];
  /** Request ID. */
  requestId: Scalars['ExternalID']['output'];
};

/** A fee applied to an order */
export type OrderFee = {
  __typename?: 'OrderFee';
  /** The fee amount */
  amount: Money;
  /** The name of the fee */
  name: Scalars['String']['output'];
  /** The original amount */
  originalAmount: Money;
  /** Amount of the fee prior to any price adjustments */
  override?: Maybe<OrderFeeOverride>;
  /** Any promotion associated with this fee */
  promotion?: Maybe<OrderAppliedFeePromotion>;
  /** The type of fee */
  type: FeeType;
};

/** Applied fee-level loyalty offers */
export type OrderFeeLevelLoyaltyOffer = OrderLoyaltyOffer & {
  __typename?: 'OrderFeeLevelLoyaltyOffer';
  /** The fee */
  fee: OrderFee;
  /** The loyalty offer */
  loyaltyOffer: LoyaltyOffer;
};

/** An override for a fee */
export type OrderFeeOverride = {
  __typename?: 'OrderFeeOverride';
  /** The new fee amount */
  amount: Money;
  /** The reason for the override */
  reason?: Maybe<Scalars['String']['output']>;
  /** The fee type */
  type: FeeType;
};

/** OrderGiftCardBalance. */
export type OrderGiftCardBalance = {
  __typename?: 'OrderGiftCardBalance';
  /** The remaining balance available after an operation on a prepaid payment method. */
  currentBalance: Money;
};

/** Additional specifications of how the customer would like to receive their order. */
export type OrderHandoffMode = {
  /** Mode to handoff the order. */
  mode: HandoffMode;
};

/** Applied item-level loyalty offers */
export type OrderItemLevelLoyaltyOffer = OrderLoyaltyOffer & {
  __typename?: 'OrderItemLevelLoyaltyOffer';
  /** The line item */
  lineItem: OrderLineItem;
  /** The loyalty offer */
  loyaltyOffer: LoyaltyOffer;
};

/** Pending redirect authorization details specific to the KNET payment processor. */
export type OrderKnetPendingRedirectAuthorizationData = {
  __typename?: 'OrderKNETPendingRedirectAuthorizationData';
  /** Payment authorization transaction identifier. */
  authorizationId: Scalars['String']['output'];
  /** The reason as to why this authorization is pending. */
  pendingReason: Scalars['String']['output'];
  /** Url to start KNET payment process. */
  redirectUrl: Scalars['URL']['output'];
};

/** A promotion effect that is applied to the whole order. */
export type OrderLevelPromotionEffect = {
  __typename?: 'OrderLevelPromotionEffect';
  /** The effect distribution config specify how the discount should be handled at the order level effect. */
  discountDistributionConfig: DiscountDistribution;
  /** The effect identifier. */
  effectId: Scalars['UUID']['output'];
  /** Items that should not be affected by the promotion effect. */
  excludedItems: Array<PromotedItem>;
  /** Items that should be affected by the promotion effect. */
  includedItems: Array<PromotedItem>;
  /** The effect the promotion has on the order's price. */
  pricingEffect: OrderLevelPromotionPricingEffect;
};

/** The possible types of pricing effects a Promotion may have at the order level. */
export type OrderLevelPromotionPricingEffect = AmountOffPromotion | PercentOffPromotion | VariableAmountOffPromotion | VariablePercentOffPromotion;

/** A representation of an item in the order. */
export type OrderLineItem = {
  /** The name of the product or bundle. */
  name: Scalars['String']['output'];
  /** The price of the line item prior to promotions & overrides being applied. */
  originalPrice: Money;
  /** The final price of the lineItem. */
  price: Money;
  /** Promotions associated to a lineItem. */
  promotions: Array<OrderLineItemPromotion>;
  /** LineItem quantity. */
  quantity: Scalars['Int']['output'];
};

/** An override for a line item */
export type OrderLineItemOverride = {
  __typename?: 'OrderLineItemOverride';
  /** The line item id */
  lineItemId: Scalars['UUID']['output'];
  /** The new price */
  price: Money;
  /** The reason for the override */
  reason?: Maybe<Scalars['String']['output']>;
};

/** A promotion on a line item */
export type OrderLineItemPromotion = {
  __typename?: 'OrderLineItemPromotion';
  /** The line item instance id */
  lineItemInstanceId: Scalars['ID']['output'];
  /** The applied promotion */
  promotion: OrderAppliedLineItemLevelPromotion;
  /** The promotion amount */
  promotionAmount?: Maybe<Money>;
  /** The pricing effect */
  promotionEffect: CartItemLevelPromotionPricingEffect;
};

/** Line Item Instance used to satisfy an Item Presence Requirement */
export type OrderLineItemPromotionRequiredItem = {
  __typename?: 'OrderLineItemPromotionRequiredItem';
  /** Unique identifier */
  lineItemInstanceId: Scalars['ID']['output'];
  /**
   * An application of Promotion on Order used to be displayed on LineItem.
   * To avoid nesting, it is similar to OrderPromotion type but there is no requiredItems and effects
   */
  lineItemPromotion: LineItemOrderPromotion;
};

/** Details an individual source of loyalty points earned, including the name and amount of points contributed by that specific source. */
export type OrderLoyaltyMetricSource = {
  __typename?: 'OrderLoyaltyMetricSource';
  /** The total points earned from this source. */
  rawValue?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** The name or description of the loyalty point source. */
  title: Scalars['String']['output'];
  /** The total points earned from this source, always rounded down to an integer that drops the decimal. */
  value: Scalars['NonNegativeInt']['output'];
};

/** The interface for order loyalty offers */
export type OrderLoyaltyOffer = {
  /** The associated loyalty offer */
  loyaltyOffer: LoyaltyOffer;
};

/** Sparse information about a menu. */
export type OrderMenu = {
  __typename?: 'OrderMenu';
  /** The sales channel that the menu belongs to. */
  channel: SalesChannel;
  /** The brand-provided identifier for the menu. */
  menuCode: Scalars['ExternalID']['output'];
  /** The UUID for the menu. */
  menuId: Scalars['UUID']['output'];
};

/** An error executing a CANCELED order request. */
export type OrderNotCancelableError = Error & {
  __typename?: 'OrderNotCancelableError';
  /** The error message. */
  message: Scalars['String']['output'];
  /**
   * Associated order.
   * @deprecated This will be replaced by orderV2.
   */
  order: CustomerOrder;
  /** Associated order */
  orderV2: Order;
};

/** An error finding the associated order. */
export type OrderNotFoundError = Error & {
  __typename?: 'OrderNotFoundError';
  /** The error message. */
  message: Scalars['String']['output'];
  /** The provided order ID. */
  orderId: Scalars['UUID']['output'];
};

/** An option type */
export type OrderOptionType = {
  __typename?: 'OrderOptionType';
  /** The name of the option type */
  name: Scalars['String']['output'];
  /** The brand-specified code for this option type */
  optionTypeCode: Scalars['ExternalID']['output'];
};

/** An option value */
export type OrderOptionValue = {
  __typename?: 'OrderOptionValue';
  /** The name of the option value */
  name?: Maybe<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the option value. */
  optionValueCode?: Maybe<Scalars['ExternalID']['output']>;
  /** Primary image for the order option value */
  primaryImage?: Maybe<Image>;
};

/** An order-level loyalty offer */
export type OrderOrderLevelLoyaltyOffer = OrderLoyaltyOffer & {
  __typename?: 'OrderOrderLevelLoyaltyOffer';
  /** The associated loyalty offer */
  loyaltyOffer: LoyaltyOffer;
};

/** Union of all types of order overrides */
export type OrderOverride = OrderFeeOverride | OrderLineItemOverride | OrderSubtotalOverride;

/** An error indicating the payment authorization was declined. */
export type OrderPaymentAuthorizationDeclineError = Error & {
  __typename?: 'OrderPaymentAuthorizationDeclineError';
  /** Decline error message. */
  message: Scalars['String']['output'];
  /** Declined paymentMethods. */
  paymentMethods?: Maybe<Array<DeclinedPaymentMethod>>;
};

/** An error indicating the payment total provided does not match the expected payment total. */
export type OrderPaymentDoesNotMatchError = Error & {
  __typename?: 'OrderPaymentDoesNotMatchError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** A payment made toward an order */
export type OrderPaymentMethod = {
  __typename?: 'OrderPaymentMethod';
  /** The amount of the order covered by this payment method */
  amount: Money;
  /** The authorization associated with the transaction */
  authorization?: Maybe<PaymentAuthorization>;
  /** The card type (VISA, Mastercard, etc.) */
  cardType?: Maybe<BankCardType>;
  /** The last four digits of the payment method. */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** The payment method type (bank card, Apple Pay, Gift Card, Google Pay, etc.) */
  paymentMethodType?: Maybe<PaymentMethodType>;
  /** The type of payment (card, gift card, cash, etc) */
  type: OrderPaymentMethodType;
};

/** Like AuthorizePaymentMethodInput but the token is optional for cash payments. */
export type OrderPaymentMethodInput = {
  amount: MoneyInput;
  /** PaymentToken is required for CARD */
  paymentToken?: InputMaybe<Scalars['String']['input']>;
  type: OrderPaymentMethodType;
};

/** The payment method type for order. */
export enum OrderPaymentMethodType {
  /** Credit or Gift card payment type. */
  Card = 'CARD',
  /** Credit or Gift card payment type to be processed during order delivery. */
  CardOnDelivery = 'CARD_ON_DELIVERY',
  /** Cash payment type. */
  Cash = 'CASH'
}

/** An error indicating the payment is not a supported type. Example, an order was placed with a paymentMethod that does not exist on the associated store. */
export type OrderPaymentNotSupportedError = Error & {
  __typename?: 'OrderPaymentNotSupportedError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** A union of the possible payment processor data values from a successful payment authorization */
export type OrderPaymentProcessorAuthorizationData = OrderAdyenPendingNativeAuthorizationData | OrderAdyenPendingRedirectAuthorizationData | OrderCybersourcePendingAuthorizationData | OrderEvertecPendingRedirectAuthorizationData | OrderKnetPendingRedirectAuthorizationData;

/** Sparse data for a Product */
export type OrderProduct = {
  __typename?: 'OrderProduct';
  /** Categories this product belongs to */
  categories: Array<OrderCategory>;
  /** Primary image for the order product */
  primaryImage?: Maybe<Image>;
  /** The product's brand-specified code */
  productCode: Scalars['ExternalID']['output'];
  /** Slug defined by the brand for this product */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** Order Product Line Item instance */
export type OrderProductLineItem = OrderLineItem & {
  __typename?: 'OrderProductLineItem';
  /** Metadata on the Cart product line item instance */
  allMetafields: Array<Metafield>;
  /**
   * Product arranged, set up and prepared to fit a specific customer use needs
   * @deprecated Will be replaced by orderConfiguredProduct
   */
  configuredProduct: ConfiguredProduct;
  /** Unique identifier for the lineItem */
  lineItemId: Scalars['UUID']['output'];
  /** Loyalty Offers */
  loyaltyOffers: Array<OrderItemLevelLoyaltyOffer>;
  /** Product name */
  name: Scalars['String']['output'];
  /** Order Configured Product */
  orderConfiguredProduct: OrderConfiguredProduct;
  /** A monetary value in a specific currency */
  originalPrice: Money;
  /** Override the amount for a lineItem, fee, or subtotal */
  override?: Maybe<OrderLineItemOverride>;
  /** Line Item price */
  price: Money;
  /** Line Item Instance used to satisfy an Item Presence Requirement */
  promotionRequiredItems: Array<OrderLineItemPromotionRequiredItem>;
  /** Promotions associated to a lineItem */
  promotions: Array<OrderLineItemPromotion>;
  /** LineItem quantity */
  quantity: Scalars['Int']['output'];
  /** Special Instructions */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** A configured product variant */
export type OrderProductVariant = {
  __typename?: 'OrderProductVariant';
  /** The name of this variant */
  name: Scalars['String']['output'];
  /** The cost of this variant */
  price: Money;
  /** Pricing mode for this variant */
  pricingMode?: Maybe<OrderProductVariantPricingMode>;
  /** Primary image for the order product variant */
  primaryImage?: Maybe<Image>;
  /** The options selected on this variant */
  selectedOptionValues: Array<OrderSelectedOptionValue>;
  /** Slug defined by the brand for this product variant */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The brand-specified code for this variant */
  variantCode: Scalars['ExternalID']['output'];
};

/** The pricing mode for a product variant */
export enum OrderProductVariantPricingMode {
  /** Fixed variant pricing */
  Fixed = 'FIXED',
  /** Time-based variant pricing */
  TimeBasedVariantPricing = 'TIME_BASED_VARIANT_PRICING'
}

/**
 * An application of a Promotion in the order.
 * If a Promotion is applied multiple times in the same order, there will be
 * multiple OrderPromotions in the order.promotions array, each having a unique
 * orderPromotionId.
 */
export type OrderPromotion = {
  __typename?: 'OrderPromotion';
  /**
   * The Redemption Code that was used to apply this instance of the promotion.
   * Will be null if a redemption code was not used for this instance.
   */
  code?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Description of an OrderPromotion */
  description?: Maybe<Scalars['String']['output']>;
  /** An Effect of a Promotion that has been applied to the order */
  effects: Array<OrderAppliedPromotionEffect>;
  /**
   * The LoyaltyOffer that was used to apply this instance of the promotion.
   * Will be null if an offer was not used for this instance.
   */
  loyaltyOffer?: Maybe<OrderLoyaltyOffer>;
  /** Name for an OrderPromotion */
  name: Scalars['String']['output'];
  /** Unique identifier for an OrderPromotion */
  orderPromotionId: Scalars['ID']['output'];
  /** The total amount of promotion adjustments for this promotion instance */
  promotionAmount: Money;
  /**
   * Line Items Instance used to fulfill the requirements.
   * Avoiding nesting/repeating the same data in a type, it contains only ids
   */
  requiredItems: Array<OrderPromotionRequiredItem>;
};

/**
 * Line Item Instance used to fulfill the requirements.
 * Avoiding nesting/repeating the same data in a type, it contains only ids
 */
export type OrderPromotionRequiredItem = {
  __typename?: 'OrderPromotionRequiredItem';
  /** Line Item unique identifier  */
  lineItemId: Scalars['UUID']['output'];
  /** Line Item Instance unique identifier */
  lineItemInstanceId: Scalars['ID']['output'];
};

/** Placeholder typedef prior to being able to extend OrderRecipient entity from cart-dgs */
export type OrderRecipient = {
  __typename?: 'OrderRecipient';
  /**
   * The recipient's address
   * @deprecated Use deliveryAddress
   */
  address?: Maybe<DeliveryAddress>;
  /** The recipient's address */
  deliveryAddress?: Maybe<OrderDeliveryAddress>;
  /** Recipient email address */
  email?: Maybe<Scalars['EmailAddress']['output']>;
  /** Recipient first name */
  firstName?: Maybe<Scalars['String']['output']>;
  /** Recipient last name */
  lastName?: Maybe<Scalars['String']['output']>;
  /** The primary contact phone number for the customer. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
};

/** A selected option value for a variant option */
export type OrderSelectedOptionValue = {
  __typename?: 'OrderSelectedOptionValue';
  /** The option type */
  optionType: OrderOptionType;
  /** The selected value */
  optionValue: OrderOptionValue;
};

/** A type representing the status of the order. */
export enum OrderStatus {
  /** When an Order is cancelled by a customer, guest support or restaurant (a person initiates this) */
  Canceled = 'CANCELED',
  /** This is the end state for an order that is fulfilled. No further changes are allowed after this status. Only refunds can be issued */
  Closed = 'CLOSED',
  /** Brands will update the status to commit once they start preparing the order. No cancellations are allowed after this status */
  Committed = 'COMMITTED',
  /** Pending order is acknowledged and confirmed by restaurant */
  Confirmed = 'CONFIRMED',
  /** Order isn't transmitted because payment authorization failed, or KFC Cloud/ Store/ POS is unresponsive */
  Failed = 'FAILED',
  /** Intermediate state that will be capturing the payment. Once that has completed, it automatically advances to Closed */
  Fulfilled = 'FULFILLED',
  /** Order is placed and awaiting confirmation */
  Pending = 'PENDING',
  /** Brands will update the status to ready when the order is ready for pickup by the customer or delivery driver */
  Ready = 'READY',
  /** Order was rejected by the POS (either restaurant rejected or the communication with the restaurant POS failed) */
  Rejected = 'REJECTED'
}

/** Sparse information about a store */
export type OrderStore = {
  __typename?: 'OrderStore';
  /** The store's address */
  address?: Maybe<OrderStoreAddress>;
  /** The store's name */
  name?: Maybe<Scalars['String']['output']>;
  /** The store's menu */
  orderMenu?: Maybe<OrderMenu>;
  /** The store's brand-specified ID */
  storeNumber: Scalars['ExternalID']['output'];
  /** The timezone the store is located in */
  timezone?: Maybe<Scalars['Timezone']['output']>;
};

/** Order store address */
export type OrderStoreAddress = Address & {
  __typename?: 'OrderStoreAddress';
  /** The first line of the address. Typically the street address or PO Box number. */
  address1: Scalars['String']['output'];
  /** The second line of the address. */
  address2?: Maybe<Scalars['String']['output']>;
  /** The name of the city, district, village, or town. */
  city: Scalars['String']['output'];
  /** The two-letter country of the address. */
  countryCode: CountryCode;
  /** Formatted using E.164 standard. For example, _+16135551111_. */
  phone: Scalars['PhoneNumber']['output'];
  /** The zip or postal code of the address. */
  postalCode: Scalars['PostalCode']['output'];
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state: Scalars['String']['output'];
};

/** A type representing an order submission. */
export type OrderSubmission = {
  /** The order submission ID. */
  submissionId: Scalars['UUID']['output'];
};

/** A type representing an accepted order submission */
export type OrderSubmissionAccepted = OrderSubmission & {
  __typename?: 'OrderSubmissionAccepted';
  /**
   * The associated customer order
   * @deprecated Will be replaced by orderV2
   */
  order: CustomerOrder;
  /** The associated order */
  orderV2: Order;
  /** The order submission ID */
  submissionId: Scalars['UUID']['output'];
};

/** Will be returned when an order submission is cancelled via cancelOrderSubmission mutation. */
export type OrderSubmissionCancelled = OrderSubmission & {
  __typename?: 'OrderSubmissionCancelled';
  /** The SalesChannel the Order was placed via. This is a optional field for external order types. */
  channel?: Maybe<SalesChannel>;
  /** Message, why Order was cancelled */
  message: Scalars['String']['output'];
  /** Describe the event of the order. This is a optional field for external order types. */
  occasion?: Maybe<DiningOccasion>;
  /** The store's brand-specified ID. This is a optional field for external order types. */
  storeNumber?: Maybe<Scalars['ExternalID']['output']>;
  /** The order submission ID */
  submissionId: Scalars['UUID']['output'];
};

/** An error indicating there was a problem submitting the order. */
export type OrderSubmissionError = Error & {
  __typename?: 'OrderSubmissionError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** A type representing an in-process order submission */
export type OrderSubmissionInProcess = OrderSubmission & {
  __typename?: 'OrderSubmissionInProcess';
  /** The order submission ID */
  submissionId: Scalars['UUID']['output'];
};

/** when a order submission or corresponding order has not been found. */
export type OrderSubmissionNotFound = OrderSubmission & {
  __typename?: 'OrderSubmissionNotFound';
  /** Message the Order was not found */
  message: Scalars['String']['output'];
  /** The order submission ID */
  submissionId: Scalars['UUID']['output'];
};

/** Will be returned when a payment authorization is challenged by the payment provider. */
export type OrderSubmissionOnHold = OrderSubmission & {
  __typename?: 'OrderSubmissionOnHold';
  /** The SalesChannel the Order was placed via. This is a optional field for external order types. */
  channel?: Maybe<SalesChannel>;
  /** Describe the event of the order. This is a optional field for external order types. */
  occasion?: Maybe<DiningOccasion>;
  /** Payment processor authorization data. */
  processorAuthorizationData: OrderPaymentProcessorAuthorizationData;
  /** The store's brand-specified ID. This is a optional field for external order types. */
  storeNumber?: Maybe<Scalars['ExternalID']['output']>;
  /** The order submission ID. */
  submissionId: Scalars['UUID']['output'];
};

/** Will be returned when payment authorization is declined, order service is unable to create an order or unable to redeem loyalty. This response has SubmissionError with all the error details in it. */
export type OrderSubmissionRejected = OrderSubmission & {
  __typename?: 'OrderSubmissionRejected';
  /** The SalesChannel the Order was placed via. This is a optional field for external order types. */
  channel?: Maybe<SalesChannel>;
  /** The failure reason */
  error: SubmissionError;
  /** Describe the event of the order. This is a optional field for external order types. */
  occasion?: Maybe<DiningOccasion>;
  /** The store's brand-specified ID. This is a optional field for external order types. */
  storeNumber?: Maybe<Scalars['ExternalID']['output']>;
  /** The order submission ID */
  submissionId: Scalars['UUID']['output'];
};

/** An override for an order subtotal */
export type OrderSubtotalOverride = {
  __typename?: 'OrderSubtotalOverride';
  /** The reason for the override */
  reason?: Maybe<Scalars['String']['output']>;
  /** The new subtotal */
  subtotal: Money;
};

/** Table number for table service handoff mode. */
export type OrderTableServiceHandoffInput = {
  /** Identifier for the table where the order should be served. */
  tableNumber?: InputMaybe<Scalars['NonEmptyString']['input']>;
};

/** The handoff mode for a Table service */
export type OrderTableServiceHandoffMode = OrderHandoffMode & {
  __typename?: 'OrderTableServiceHandoffMode';
  /** The selected handoff mode */
  mode: HandoffMode;
  /** Identifier for the table where the order should be served. */
  tableNumber?: Maybe<Scalars['NonEmptyString']['output']>;
};

/** A tax item applied to an order */
export type OrderTax = {
  __typename?: 'OrderTax';
  /** The tax amount */
  amount: Money;
  /** Portion of tax already included in the item prices */
  inclusiveTaxAmount?: Maybe<Money>;
  /** The name of the tax */
  name: Scalars['String']['output'];
};

/** Order Search time Filter */
export enum OrderTimeFilter {
  /** Filter by order time */
  OrderTime = 'ORDER_TIME',
  /** Filter by promised time */
  PromisedTime = 'PROMISED_TIME'
}

/** Which time field and dates should the order search filter by */
export type OrderTimeQueryInput = {
  /** Latest time in filter range. Default 15 days after startTime. */
  endTime?: InputMaybe<Scalars['DateTime']['input']>;
  /** Which time field should the order search filter by.  Default ORDER_TIME */
  filter?: InputMaybe<OrderTimeFilter>;
  /** Earliest time in filter range.  Default 15 days ago */
  startTime?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Type to describe how the order was placed */
export enum OrderType {
  /** Order is submitted via an ecommerce platform */
  Ecommerce = 'ECOMMERCE',
  /** Order is submitted via an external aggregators platform like Doordash, Ubereats */
  External = 'EXTERNAL',
  /** Order is submitted via a POS or Kiosk at a store */
  Instore = 'INSTORE'
}

/**
 * Orderability conflicts prevent orders from being placed on a cart.  They must be
 * corrected before an order is submitted, otherwise order submission will fail.
 */
export type OrderabilityConflict = {
  message: Scalars['String']['output'];
};

/** A Cart on which an Order is allowed to be placed */
export type OrderableCart = Cart & {
  __typename?: 'OrderableCart';
  /** Loyalty details that have been applied to the cart */
  appliedLoyalty: CartAppliedLoyalty;
  /**
   * DEPRECATED: Use in the future Cart.promotions instead.
   * Effects that ended up in the cart after applying promotions,
   * are not promotions themselves and do not contain any data
   * (an array of required items as Cart.promotions does)
   * about required items.
   * @deprecated Use Cart.promotions Instead
   */
  appliedPromotions: Array<CartAppliedPromotion>;
  /** Non-product expenses incurred on the cart */
  belowLineItems: CartBelowLineItems;
  /** The ID of the cart */
  cartId: Scalars['UUID']['output'];
  /** The sales channel for the cart */
  channel: SalesChannel;
  /** The Time the cart was created */
  createdAt: Scalars['DateTime']['output'];
  /** Delivery Provider */
  deliveryProvider?: Maybe<DeliveryProvider>;
  /** The pick up time estimated by delivery provider. */
  estimatedDeliveryPickupTime?: Maybe<Scalars['DateTime']['output']>;
  /** The time the customer is expected to receive the order */
  estimatedPromisedTime: Scalars['DateTime']['output'];
  /** Represents the method by which the order should be handed over; the specific type varies based on the handmode enum value specified in the input */
  handoffMode?: Maybe<CartHandoffMode>;
  /**
   * BETA: Integration with the new Recommendations Service is WIP.
   *
   * Recommendation Data being returned by the Customer Intelligence Engine
   */
  itemRecommendations: CartItemRecommendations;
  /** The latest time the cart can be picked up from the store */
  latestPickup?: Maybe<PickupDeadline>;
  /** The items in the cart */
  lineItems: Array<CartLineItem>;
  /** Fetch a metafield in the cart */
  metafield?: Maybe<Metafield>;
  /** Search for multiple Metafields in the cart */
  metafields: MetafieldConnection;
  /** The occasion the cart is localized to */
  occasion?: Maybe<StoreOccasion>;
  /** Pricing overrides applied to the cart */
  overrides: Array<CartOverride>;
  /** The customer account that the cart belongs to */
  owner: Customer;
  /** Payments that have been added to the cart */
  paymentMethods: Array<CartPaymentMethod>;
  /** Previous order ID */
  previousOrderId?: Maybe<Scalars['UUID']['output']>;
  /**
   * Instances of a Promotions that have been applied to the cart.
   * If a promotion is applied more than once to the cart, there will be
   * multiple entries, with a unique cartPromotionId.
   */
  promotions: Array<CartPromotion>;
  /** Contact details of the person receiving the order */
  recipient?: Maybe<CartOrderRecipient>;
  /**
   * DEPRECATED: Use Cart.itemRecommendations.mode instead
   * BETA: The new Recommendations Service is WIP.  This field will return null until the service has been deployed to the environment & tested
   *
   * The mode by which recommendations should be made to the client when using the Yum Recommendations Service.  To train the ML model, key off this enum to determine if/how recommendations should be presented to the client.
   *
   * PERSONALIZED: UI should display items from the recommendedItems array
   * DEFAULT: UI should display static recommendations from CMS
   * DISABLED: UI should not display any recommendations
   *
   * If this mode is null, this signifies that the recommendations service is not returning data.
   * @deprecated Use Cart.itemRecommendations.mode instead
   */
  recommendationMode?: Maybe<CartRecommendationMode>;
  /**
   * DEPRECATED: Use Cart.itemRecommendations.items instead
   * BETA: The new Recommendations Service is WIP.  This field will return empty until the service has been deployed to the environment & tested
   *
   * Products/Bundles that have been recommended based on lineItems in cart
   * @deprecated Use Cart.itemRecommendations.items instead
   */
  recommendedItems: Array<RecommendedCartItem>;
  /** The time the customer requested to receive their food. */
  requestedTime?: Maybe<Scalars['DateTime']['output']>;
  /** The store the cart is localized to */
  store?: Maybe<Store>;
  /** How much the customer owes for this order */
  total: Money;
  /** The time the cart was last updated */
  updatedAt: Scalars['DateTime']['output'];
  /**
   * Notifications that might required the customer's attention
   * See Guide for more details: https://yumkb.yumconnect.dev/docs/Guides/Commerce/Cart/Warnings
   */
  warnings: Array<CartWarning>;
};


/** A Cart on which an Order is allowed to be placed */
export type OrderableCartItemRecommendationsArgs = {
  recommendationModelId?: InputMaybe<Scalars['ID']['input']>;
};


/** A Cart on which an Order is allowed to be placed */
export type OrderableCartMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A Cart on which an Order is allowed to be placed */
export type OrderableCartMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Information about pagination in a connection. */
export type PageInfo = {
  __typename?: 'PageInfo';
  /** When paginating forwards, are there more items? */
  hasNextPage: Scalars['Boolean']['output'];
  /** When paginating backwards, are there more items? */
  hasPreviousPage: Scalars['Boolean']['output'];
};

/** Pages types for the payments frontend sdk for payment card entry and tokenization */
export enum PageType {
  /** Guest customer anonymous checkout. No saved payment */
  GuestCheckout = 'GUEST_CHECKOUT',
  /** Registered Checkout. Optional user saved payment */
  UserCheckout = 'USER_CHECKOUT',
  /** Registered user non-checkout save card (Account management) */
  UserSaveNewCard = 'USER_SAVE_NEW_CARD'
}

/** Represents an error found when processing passkey removal */
export type PasskeyNotFoundError = Error & {
  __typename?: 'PasskeyNotFoundError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

/** Represents an error in input for verifyPasskeySetup mutation */
export type PasskeySetupNotVerifiedError = Error & {
  __typename?: 'PasskeySetupNotVerifiedError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

export type PasswordLoginMethod = {
  __typename?: 'PasswordLoginMethod';
  expired: Scalars['Boolean']['output'];
  expiredAt?: Maybe<Scalars['DateTime']['output']>;
};

/** The requested delivery time exceeds the maximum amount of time a delivery can be scheduled. */
export type PastMaxDeliveryTimeError = Error & {
  __typename?: 'PastMaxDeliveryTimeError';
  message: Scalars['String']['output'];
};

/** An error indicating the provided payment total is above the maximum amount allowed. This can be configured in the associated store settings. */
export type PaymentAboveMaximumOrderAmountError = Error & {
  __typename?: 'PaymentAboveMaximumOrderAmountError';
  /** The maximum amount allowed. */
  maxAmount?: Maybe<Scalars['PositiveInt']['output']>;
  /** The error message. */
  message: Scalars['String']['output'];
};

/** Payment transaction statuses */
export enum PaymentApprovalStatus {
  /** Approved */
  Approved = 'APPROVED',
  /** Cancelled */
  Cancelled = 'CANCELLED',
  /** Declined */
  Declined = 'DECLINED',
  /** Pending */
  Pending = 'PENDING'
}

/** The details for a payment authorization transaction. */
export type PaymentAuthorization = {
  __typename?: 'PaymentAuthorization';
  /** The amount and currency code for the authorization operation */
  amount: Money;
  /** Any amount uncovered by the provided payment method. This is for informational purposes to the requestor. Amounts authorized below the requested amount are treated as a decline */
  amountDue?: Maybe<Money>;
  /** Payment authorization transaction identifier. */
  authorizationId: Scalars['String']['output'];
  /** The remaining balance available after an operation on a prepaid payment method */
  balance?: Maybe<GiftCardBalance>;
  /** The batch authorization details if payment authorization is a batch member */
  batch?: Maybe<BatchPaymentAuthorization>;
  /** The card type (VISA, Mastercard, etc.) */
  cardType?: Maybe<BankCardType>;
  /** The last four digits of the payment method */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** Unique identifier for the payment method */
  paymentMethodIdentifier?: Maybe<Scalars['ID']['output']>;
  /** The payment method type (bank card, Apple Pay, Gift Card, Google Pay, etc.) */
  paymentMethodType: PaymentMethodType;
  /** The status of the authorization operation */
  status: PaymentApprovalStatus;
};

/** The connection type for payment authorization transactions */
export type PaymentAuthorizationConnection = {
  __typename?: 'PaymentAuthorizationConnection';
  /** A list of edges. */
  edges: Array<PaymentAuthorizationEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in an authorization connection. */
export type PaymentAuthorizationEdge = {
  __typename?: 'PaymentAuthorizationEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<PaymentAuthorization>;
};

/** An error indicating the provided payment total is below the minium amount allowed. This can be configured in the associated store settings. */
export type PaymentBelowMinimumOrderAmountError = Error & {
  __typename?: 'PaymentBelowMinimumOrderAmountError';
  /** The error message. */
  message: Scalars['String']['output'];
  /** The minium amount allowed. */
  minAmount?: Maybe<Scalars['NonNegativeInt']['output']>;
};

/** An error creating a customer record */
export type PaymentCustomerCreateError = Error & {
  __typename?: 'PaymentCustomerCreateError';
  /** Error message */
  message: Scalars['String']['output'];
  /** A reason or categorization for the error */
  reason?: Maybe<Scalars['String']['output']>;
};

/** An amount per payment method intended to be charged */
export type PaymentMethodAmountInput = {
  /** The intended amount for the payment method */
  amount: MoneyInput;
  /** The payment method for the associated amount to be charged */
  paymentMethod: PaymentMethodType;
};

/** The input provided is incompatable with the PaymentMethod(s) for the PaymentSession */
export type PaymentMethodMismatchError = Error & {
  __typename?: 'PaymentMethodMismatchError';
  message: Scalars['String']['output'];
};

/** An error indicating a paymentMethod is required. */
export type PaymentMethodRequiredError = Error & {
  __typename?: 'PaymentMethodRequiredError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/** The available payment transaction types */
export enum PaymentMethodType {
  /** Apple mobile payment */
  ApplePay = 'APPLE_PAY',
  /** Bank issued payment card */
  BankCard = 'BANK_CARD',
  /** Brand issued prepaid card */
  GiftCard = 'GIFT_CARD',
  /** Google mobile payment */
  GooglePay = 'GOOGLE_PAY',
  /** PayPal payment */
  Paypal = 'PAYPAL',
  /** Venmo payment */
  Venmo = 'VENMO'
}

/**
 * One or more payments in the cart is not supported by the Store Occasion.
 * Prompt customer to update payment type to one that is supported in the Store.occaions.paymentTypes array.
 */
export type PaymentMethodsNotSupportedByOccasion = OrderabilityConflict & {
  __typename?: 'PaymentMethodsNotSupportedByOccasion';
  /** Error Message */
  message: Scalars['String']['output'];
  /** The store occasion (can be used to fetch the valid payment types for the occasion */
  occasion: StoreOccasion;
  /** The methods that are not supported */
  unsupportedMethods: Array<CartPaymentMethod>;
};

/** Available payment processor operations */
export enum PaymentOperationType {
  /** Authorization */
  Authorization = 'AUTHORIZATION',
  /** Capture */
  Capture = 'CAPTURE',
  /** Prepaid */
  Prepaid = 'PREPAID',
  /** Refund */
  Refund = 'REFUND',
  /** Tokenization */
  Tokenization = 'TOKENIZATION',
  /** Void */
  Void = 'VOID'
}

/** Payment processors in use by Yum! payments services */
export enum PaymentProcessor {
  /** Adyen */
  Adyen = 'ADYEN',
  /** Adyen Mock */
  Adyenm = 'ADYENM',
  /** Cybersource */
  Cybersource = 'CYBERSOURCE',
  /** Cybersource Mock */
  Cybersourcem = 'CYBERSOURCEM',
  /** Evertec */
  Evertec = 'EVERTEC',
  /** Evertec Mock */
  Evertecm = 'EVERTECM',
  /** First Data */
  Fd = 'FD',
  /** First Data Mock */
  Fdm = 'FDM',
  /** KNET */
  Knet = 'KNET',
  /** KNET Mock */
  Knetm = 'KNETM',
  /** Niubiz */
  Niubiz = 'NIUBIZ',
  /** Processor responsible for handling out-of-band gift card operations */
  OutOfBandGiftcard = 'OUT_OF_BAND_GIFTCARD',
  /** Verifone */
  Vf = 'VF',
  /** Verifone Mock */
  Vfm = 'VFM'
}

/** An error executing some operation with a payment processor. */
export type PaymentProcessorError = Error & {
  __typename?: 'PaymentProcessorError';
  /** PaymentProcessor error message. */
  message: Scalars['String']['output'];
  /** If available, a reason or categorization of the error. */
  reason?: Maybe<Scalars['String']['output']>;
};

/** Common values of processor specific data for a saved payment */
export type PaymentProcessorSavedPaymentData = {
  /** The payment processor for the saved payment record */
  processorType: PaymentProcessor;
};

/** Details the client-side payment session. */
export type PaymentSession = {
  __typename?: 'PaymentSession';
  /** Session customer details */
  customer: PaymentSessionCustomer;
  /** Session device details */
  device: PaymentSessionDevice;
  /** Processor used for the payment session */
  processor: PaymentProcessor;
  /** Identifier for the payment session */
  sessionId: Scalars['ID']['output'];
};

export type PaymentSessionConfigurationError = Error & {
  __typename?: 'PaymentSessionConfigurationError';
  message: Scalars['String']['output'];
  reason?: Maybe<Scalars['String']['output']>;
};

/** Customer for payment session */
export type PaymentSessionCustomer = {
  __typename?: 'PaymentSessionCustomer';
  /** Customer identifier */
  customerId: Scalars['String']['output'];
  /** The customer email address for the session */
  email?: Maybe<Scalars['EmailAddress']['output']>;
  /** Customer first name */
  firstName?: Maybe<Scalars['String']['output']>;
  /** Customer type designation integrations */
  isGuest: Scalars['Boolean']['output'];
  /** Customer last name */
  lastName?: Maybe<Scalars['String']['output']>;
  /** The customer phone number for the session */
  phoneNumber?: Maybe<Scalars['PhoneNumber']['output']>;
  /** Customer registration date - null for guest users */
  registrationDate?: Maybe<Scalars['DateTime']['output']>;
};

/** Device-level data for the payment session */
export type PaymentSessionDevice = {
  __typename?: 'PaymentSessionDevice';
  /** A unique device identifier */
  deviceId: Scalars['String']['output'];
  /** Device IP address */
  ipAddress?: Maybe<Scalars['String']['output']>;
  /** Device user language */
  language?: Maybe<Scalars['String']['output']>;
  /** The device type or model information */
  model?: Maybe<Scalars['String']['output']>;
  /** The device operating system */
  operatingSystem?: Maybe<Scalars['String']['output']>;
  /** Device browser platform */
  platform?: Maybe<Scalars['String']['output']>;
  /** Device lat/long coordinates */
  position?: Maybe<GeoJsonPoint>;
  /** The client SDK version */
  sdkVersion?: Maybe<Scalars['String']['output']>;
  /** Device browser user agent */
  userAgent?: Maybe<Scalars['String']['output']>;
  /** Device browser vendor */
  vendor?: Maybe<Scalars['String']['output']>;
};

/** Device details for the payment session */
export type PaymentSessionDeviceInput = {
  /** A unique device identifier */
  deviceId: Scalars['String']['input'];
  /** Device IP address */
  ipAddress?: InputMaybe<Scalars['String']['input']>;
  /** Device user language */
  language?: InputMaybe<Scalars['String']['input']>;
  /** The device type or model information */
  model?: InputMaybe<Scalars['String']['input']>;
  /** The device operating system */
  operatingSystem?: InputMaybe<Scalars['String']['input']>;
  /** Device browser platform */
  platform?: InputMaybe<Scalars['String']['input']>;
  /** Device lat/long coordinates */
  position?: InputMaybe<GeoJsonPointInput>;
  /** The client SDK version */
  sdkVersion?: InputMaybe<Scalars['String']['input']>;
  /** Device browser user agent */
  userAgent?: InputMaybe<Scalars['String']['input']>;
  /** Device browser vendor */
  vendor?: InputMaybe<Scalars['String']['input']>;
};

/**
 * The session either:
 * - doesn't exist
 * - has expired
 * - belongs to another customer
 */
export type PaymentSessionNotFoundError = Error & {
  __typename?: 'PaymentSessionNotFoundError';
  message: Scalars['String']['output'];
};

/** No pending authorization found for the payment session */
export type PendingAuthorizationNotFoundError = Error & {
  __typename?: 'PendingAuthorizationNotFoundError';
  /** Error message */
  message: Scalars['String']['output'];
};

/** A pricing effect that takes a percentage of the price off the item/order. */
export type PercentOffPromotion = {
  __typename?: 'PercentOffPromotion';
  /** Optional field indicating the maximum discount amount to be applied by the effect */
  maxPromotionAmount?: Maybe<Scalars['PositiveInt']['output']>;
  /** The percentage to take off the item/order. */
  percentage: Scalars['NonNegativeInt']['output'];
};

export type PhoneAlreadyInUseError = Error & {
  __typename?: 'PhoneAlreadyInUseError';
  customerId: Scalars['UUID']['output'];
  message: Scalars['String']['output'];
};

export type PickupDeadline = {
  /** The latest time the customer can pick up their order */
  time: Scalars['DateTime']['output'];
};

/** The deadline to pick up the order is approaching */
export type PickupDeadlineApproaching = CartWarning & {
  __typename?: 'PickupDeadlineApproaching';
  deadline: PickupDeadline;
  message: Scalars['String']['output'];
};

export type ProcessorSessionInputError = Error & {
  __typename?: 'ProcessorSessionInputError';
  message: Scalars['String']['output'];
  reason?: Maybe<Scalars['String']['output']>;
};

/** A product represents a single item or collection of items available for purchase. */
export type Product = HasMetafields & Node & {
  __typename?: 'Product';
  /**
   * Indicate if all variants of this product have been flagged as blackout. Blacked out items are those that are removed from sale by store management for operational reasons.
   * @deprecated Use 'allVariantsBlackoutExpiry' instead. If allVariantsBlackoutExpiry is null, the products's variants are not in black out.
   */
  allVariantsBlackout: Scalars['Boolean']['output'];
  /** The time at which 'allVariantsBlackout' will no longer be considered in blackout. */
  allVariantsBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Information for determining whether this product is available for sale. */
  availability: ItemAvailability;
  /**
   * Indicate if this product has been flagged as blackout for this store. Blacked out items are those that are removed from sale by store management for operational reasons.
   * @deprecated Use 'productBlackoutExpiry' instead. If productBlackoutExpiry is null, the product is not in black out.
   */
  blackout: Scalars['Boolean']['output'];
  /**
   * The time at which 'blackout' will expire.
   * @deprecated Use 'productBlackoutExpiry' instead.
   */
  blackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier defined by the brand for this product */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this product */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this product */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Brand-provided keywords used to denote this product as part of some classification of products. */
  brandTags: Array<Scalars['String']['output']>;
  /** The categories this product is a member of. */
  categories: Array<Category>;
  /** The default variant for the product. */
  defaultVariant?: Maybe<ProductVariant>;
  /** The customer-facing description of the product. */
  description?: Maybe<Scalars['String']['output']>;
  /**
   * Whether or not customers may specify special instructions when ordering this product.
   * @deprecated Recommended to show/hide special instructions as a universal setting for a market, and not on a per-product basis.
   */
  disableSpecialInstructions: Scalars['Boolean']['output'];
  id: Scalars['ID']['output'];
  /** Images associated with this product. */
  images: Array<Image>;
  /** Legal disclaimers associated with this product. */
  legalText?: Maybe<Scalars['String']['output']>;
  /** The menu that this product belongs to. */
  menu: Menu;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The customer-facing display name of the product. */
  name?: Maybe<Scalars['String']['output']>;
  /** Nutrition information for this product. */
  nutritionInformation: Array<Scalars['String']['output']>;
  /** The list of options for the product. */
  options: Array<OptionType>;
  /** The primary image associated with this product. */
  primaryImage?: Maybe<Image>;
  /** The time at which product 'blackout' will expire. If null, the product is not in black out. */
  productBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** The brand-provided, stable identifier for the product. Must be unique to the menu. */
  productCode: Scalars['ExternalID']['output'];
  /** Keywords used to identify a product as potentially being eligible for particular promotions. */
  promoTags: Array<Scalars['String']['output']>;
  /** Slug defined by the brand for this product */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The list of variants for the product. */
  variants: Array<ProductVariant>;
};


/** A product represents a single item or collection of items available for purchase. */
export type ProductMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A product represents a single item or collection of items available for purchase. */
export type ProductMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** A product represents a single item or collection of items available for purchase. */
export type ProductVariantsArgs = {
  blackouts?: InputMaybe<ProductVariantsBlackoutsInput>;
  variantCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};

export type ProductAvailabilityDeadline = PickupDeadline & {
  __typename?: 'ProductAvailabilityDeadline';
  lineItem: CartLineItem;
  time: Scalars['DateTime']['output'];
};

/** The set of possible blackouts across a 'Product' to filter for. */
export type ProductBlackoutFilterInput = {
  /** Return items if all product's variants match the following. */
  allVariantsBlackout: Scalars['Boolean']['input'];
  /** Return items if product blackout matches the following. */
  blackout: Scalars['Boolean']['input'];
};

export type ProductCategoryItem = {
  __typename?: 'ProductCategoryItem';
  product: Product;
};

/** The connection type for Product. */
export type ProductConnection = {
  __typename?: 'ProductConnection';
  /** A list of edges. */
  edges: Array<ProductEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type ProductEdge = {
  __typename?: 'ProductEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<Product>;
};

/** A valid product in the cart */
export type ProductLineItem = CartLineItem & {
  __typename?: 'ProductLineItem';
  /** Brand Specific Data added to the line item */
  allMetafields: Array<Metafield>;
  /** The configuration of the product that the customer is ordering */
  configuredProduct: ConfiguredProduct;
  /** The ID of the line item */
  lineItemId: Scalars['UUID']['output'];
  /**
   * Loyalty Offers applied to the line item
   * @deprecated Performance Issues. Use CartAppliedLoyaltyOffer next in Promotions array instead. Effective May 2024
   */
  loyaltyOffers: Array<CartItemLevelLoyaltyOffer>;
  /** The name of the product or bundle */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of the line item prior to promotions & overrides being applied */
  originalPrice: Money;
  /** The amount the customer owes for a lineItem, fee, or subtotal overrided directly by brands. */
  override?: Maybe<CartLineItemOverride>;
  /** The final price of the line item */
  price: Money;
  /** Promotion requirements using instances of this line item */
  promotionRequiredItems: Array<CartLineItemPromotionRequiredItem>;
  /** Promotions Applied to instances of the line item */
  promotions: Array<CartLineItemPromotion>;
  /** How many of this line item the customer is ordering */
  quantity: Scalars['Int']['output'];
  /** Recommendation code for the product */
  recommendationCode?: Maybe<Scalars['ID']['output']>;
  /** Instructions left by the customer */
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

/** Input for adding product lineItem to a cart */
export type ProductLineItemInput = {
  /** The configured product to add to the cart. */
  configuredProduct: ConfiguredProductInput;
  /**
   * Brand-specific data to associate with this product line item.
   * Metafields are identified by a unique combination of key and namespace.
   * If duplicate key-namespace combinations are found, only the last occurrence will be saved.
   * Note: Product line items with identical configurations but different metafields will be treated as separate items and will not be merged together.
   */
  metafields?: InputMaybe<Array<MetafieldInput>>;
  /** How many of this product the customer is ordering. */
  quantity?: Scalars['PositiveInt']['input'];
  /** Recommendation code for the product */
  recommendationCode?: InputMaybe<Scalars['ID']['input']>;
  /** Any additional information about the product the customer wants to send to the kitchen. */
  specialInstructions?: InputMaybe<Scalars['String']['input']>;
};

/** The input for ordering menu products */
export type ProductOrderByInput = {
  /** Order menu products by its blackout expiry date */
  blackoutExpiry?: InputMaybe<Sort>;
  /** Order menu products by product's name */
  name?: InputMaybe<Sort>;
};

/** The ProductVariant represents a product made up of one or more product options. */
export type ProductVariant = HasMetafields & Node & {
  __typename?: 'ProductVariant';
  /** Information for determining whether this variant is available for sale. */
  availability: ItemAvailability;
  /** Indicates the variant can be purchased only through a bundle and not a la carte. */
  availableInBundleOnly: Scalars['Boolean']['output'];
  /**
   * Indicate if this variant has been flagged as blackout for this store. Blacked out items are those that are removed from sale by store management for operational reasons.
   * @deprecated Use 'variantBlackoutExpiry' instead. If variantBlackoutExpiry is null, the variant is not in black out.
   */
  blackout: Scalars['Boolean']['output'];
  /**
   * The time at which 'blackout' will expire.
   * @deprecated Use 'variantBlackoutExpiry' instead.
   */
  blackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier defined by the brand for this variant */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this variant */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this variant */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Brand-specified tags for this variant. */
  brandTags: Array<Scalars['String']['output']>;
  /** Indicates that one of the default modifiers of this variant have been flagged as blackout, and if so, when it will expire. If null, then a default modifier is not in blackout. */
  defaultModifierBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** The list of modifiers included on the variant. */
  defaultModifiers: Array<DefaultModifier>;
  id: Scalars['ID']['output'];
  /** Images associated with this variant. */
  images: Array<Image>;
  /** The maximum modifier weight allowed accross all slots of this variant */
  maxAllowedModifierWeight?: Maybe<Scalars['PositiveFloat']['output']>;
  /** Maximum number of times this variant allowed to be added both individually and as part of a bundle to a cart. */
  maxCartQuantityAllowed?: Maybe<Scalars['PositiveInt']['output']>;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** Indicates if the variant is modifiable */
  modifiable: Scalars['Boolean']['output'];
  /** The customer-facing display name of the variant. */
  name?: Maybe<Scalars['String']['output']>;
  /** Nutrition information for this variant. */
  nutritionInformation: Array<Scalars['String']['output']>;
  /** The base price of the product variant. */
  price: Money;
  /** The pricing mode for the product. */
  pricingMode: ProductVariantPricingMode;
  /** The pricing mode settings corresponding to a variant pricing mode. */
  pricingModeSettings?: Maybe<ProductVariantPricingModeSettings>;
  /** The primary image associated with this variant. */
  primaryImage?: Maybe<Image>;
  /** The product that this variant belongs to. */
  product: Product;
  /** Indicates if this variant's parent product has been flagged as blackout, and if so, when it will expire. If null, then the product is not in blackout. */
  productBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Promotion tags for this variant. */
  promoTags: Array<Scalars['String']['output']>;
  /**
   * Indicate if an option value that this variant is defined by has been flagged as blackout.
   * @deprecated Use 'requiredOptionValueBlackoutExpiry' instead. If requiredOptionValueBlackoutExpiry is null, the variant's required option value is not in black out.
   */
  requiredOptionValueBlackout: Scalars['Boolean']['output'];
  /** The time at which 'requiredOptionValueBlackout' will no longer be considered in blackout. */
  requiredOptionValueBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** The list of option types and their option values that make up the variant. */
  selectedOptionValues: Array<SelectedOptionValue>;
  /**
   * The list of option values that make up the variant.
   * @deprecated use selectedOptionValues
   */
  selectedOptions: Array<OptionValue>;
  /** The list of slots of the variant. */
  slots: Array<Slot>;
  /** Slug defined by the brand for this variant */
  slug?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The time at which variant 'blackout' will expire. If null, the variant is not in black out. */
  variantBlackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** The brand-provided, stable identifier for the variant. Must be unique to the menu. */
  variantCode: Scalars['ExternalID']['output'];
};


/** The ProductVariant represents a product made up of one or more product options. */
export type ProductVariantMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** The ProductVariant represents a product made up of one or more product options. */
export type ProductVariantMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** The ProductVariant represents a product made up of one or more product options. */
export type ProductVariantSlotsArgs = {
  slotCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};

/** The connection type for ProductVariant. */
export type ProductVariantConnection = {
  __typename?: 'ProductVariantConnection';
  /** A list of edges. */
  edges: Array<ProductVariantEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type ProductVariantEdge = {
  __typename?: 'ProductVariantEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<ProductVariant>;
};

/** The pricing mode for a product. */
export enum ProductVariantPricingMode {
  /** Fixed variant pricing. */
  Fixed = 'FIXED',
  /** Time-based variant pricing. */
  TimeBasedVariantPricing = 'TIME_BASED_VARIANT_PRICING'
}

/** The pricing mode settings corresponding to a variant pricing mode. */
export type ProductVariantPricingModeSettings = TimeBasedProductVariantPricing;

/** The set of possible blackouts across a 'ProductVariant' to filter for. */
export type ProductVariantsBlackoutsInput = {
  /** Filter for variants where 'ProductVariant.blackout' is the following. */
  blackout: Scalars['Boolean']['input'];
  /** Filter for variants where 'ProductVariant.defaultModifierBlackout' is the following. */
  defaultModifierBlackout: Scalars['Boolean']['input'];
  /** Filter for variants where 'ProductVariant.productBlackout' is the following. */
  productBlackout: Scalars['Boolean']['input'];
  /** Filter for variants where 'ProductVariant.requiredOptionValueBlackout' is the following. */
  requiredOptionValueBlackout: Scalars['Boolean']['input'];
};

export type PromoCodeNotFoundInCartError = Error & {
  __typename?: 'PromoCodeNotFoundInCartError';
  code: Scalars['NonEmptyString']['output'];
  message: Scalars['String']['output'];
};

/** Promo Modifier */
export type PromoModifier = {
  __typename?: 'PromoModifier';
  /** Modifier Code */
  modifierCode: Scalars['ExternalID']['output'];
  /** Name */
  name?: Maybe<Scalars['String']['output']>;
};

/** Promo Modifier Weight */
export type PromoModifierWeight = {
  __typename?: 'PromoModifierWeight';
  /** Modifier Code */
  modifierCode: Scalars['ExternalID']['output'];
  /** Modifier Weight Value */
  modifierWeightValue: Scalars['NonNegativeFloat']['output'];
  /** Name */
  name: Scalars['String']['output'];
};

/** The types of prices to target for bundle line items */
export enum PromotedBundleLineItemPriceTarget {
  /** Only price of bundle. No modifiers or choices */
  BundlePrice = 'BUNDLE_PRICE',
  /**
   * Bundle base price and choice base price. No modifiers
   * @deprecated No brand support needed. Start Date: 2025-09-25 End Date: 2026-03-25
   */
  BundlePriceWithChoiceBasePrice = 'BUNDLE_PRICE_WITH_CHOICE_BASE_PRICE',
  /** Total price of bundle(bundle + choices + modifiers) */
  Price = 'PRICE'
}

/** The possible representations of products defined in a Promotion entity's requirements or effects. */
export type PromotedItem = PromotedItemBundle | PromotedItemProduct | PromotedItemProductVariant | PromotedItemTag;

/** A promoted item bundle. */
export type PromotedItemBundle = {
  __typename?: 'PromotedItemBundle';
  /** The unique external bundle code. */
  bundleCode: Scalars['ExternalID']['output'];
  /** The price target */
  bundlePriceTarget: PromotedBundleLineItemPriceTarget;
  /** The Promoted item identifier. */
  promotedItemId: Scalars['UUID']['output'];
};

/** A promoted item product. */
export type PromotedItemProduct = {
  __typename?: 'PromotedItemProduct';
  /** The slot modifier effects */
  modifierEffects: Array<ModifierEffect>;
  /** The modifier requirements */
  modifierRequirements: Array<ModifierRequirement>;
  /**
   * The list of options that must apply to any product matching the product code.
   * Applied such that for each of the option type restrictions listed, a product must match one possible option value per type to be valid.
   * For example, if restricting to a specific crust type, the crust option type restriction would be listed here with all possible crust types that are allowed.
   * These restrictions are cumulative, so if you want to restrict to a specific crust type AND a specific size, both restrictions must be listed here.
   * @deprecated Use 'optionFilters' instead.
   */
  optionRestrictions?: Maybe<Array<PromotedProductOptionRestriction>>;
  /** The type of price the promotion should target (i.e. base price or base price with modifiers). */
  priceTarget: PromotedProductLineItemPriceTarget;
  /** The unique external product code. */
  productCode: Scalars['ExternalID']['output'];
  /** The Promoted item identifier. */
  promotedItemId: Scalars['UUID']['output'];
  /** The slot requirements */
  slotRequirements: Array<SlotRequirement>;
};

/** A promoted item product with a variant code. */
export type PromotedItemProductVariant = {
  __typename?: 'PromotedItemProductVariant';
  /** The slot modifier effects */
  modifierEffects: Array<ModifierEffect>;
  /** The modifier requirements */
  modifierRequirements: Array<ModifierRequirement>;
  /** The type of price the promotion should target (i.e. base price or base price with modifiers). */
  priceTarget: PromotedProductLineItemPriceTarget;
  /** An override to the default pricing effect, if any. */
  pricingEffectOverride?: Maybe<ItemLevelPromotionPricingEffect>;
  /** The unique external product code. */
  productCode: Scalars['ExternalID']['output'];
  /** The variant code. */
  productVariantCode: Scalars['ExternalID']['output'];
  /** The Promoted item identifier. */
  promotedItemId: Scalars['UUID']['output'];
  /** The slot requirements */
  slotRequirements: Array<SlotRequirement>;
};

/** A promoted item tag. */
export type PromotedItemTag = {
  __typename?: 'PromotedItemTag';
  /** The promo tag to be targetted. */
  promoTag: Scalars['String']['output'];
  /** The list of entities targeted by the promoTag field. */
  promoTagTarget: Array<PromotionPromoTagTarget>;
  /** The Promoted item identifier. */
  promotedItemId: Scalars['UUID']['output'];
};

/** The types of prices a line item can have. */
export enum PromotedProductLineItemPriceTarget {
  /** The base price refers to the variant price (product + options) without any modifiers included. */
  BasePrice = 'BASE_PRICE',
  /** The total price of the item including modifiers. */
  BasePriceWithModifiers = 'BASE_PRICE_WITH_MODIFIERS'
}

/** The  option filter that must be present on a product for the requirement/effect to be met. */
export type PromotedProductOptionFilter = {
  __typename?: 'PromotedProductOptionFilter';
  /** The option type's identifier, i.e. Crust Type. */
  optionTypeCode?: Maybe<Scalars['ExternalID']['output']>;
  /** The possible option values for the option type filter, i.e. Pan-Crust, Thin-Crust, etc. */
  optionValueCodes: Array<Scalars['ExternalID']['output']>;
};

/** The product option restriction that must be present on a product for the requirement to be met. */
export type PromotedProductOptionRestriction = {
  __typename?: 'PromotedProductOptionRestriction';
  /** The option type's identifier, i.e. Crust Type. */
  optionTypeCode: Scalars['ExternalID']['output'];
  /** The possible option values for the option type restriction, i.e. Pan-Crust, Thin-Crust, etc. */
  optionValueCodes: Array<Scalars['ExternalID']['output']>;
};

/** A promotion represents a discount strategy with a set of restriction criteria (requirements) and effects. */
export type Promotion = {
  __typename?: 'Promotion';
  /** All redemption codes associated with a promotion. */
  allRedemptionCodes: Array<Scalars['NonEmptyString']['output']>;
  /** Should this promotion be automatically applied? */
  automatic: Scalars['Boolean']['output'];
  /** Array of string to be used as categorization only */
  brandTags: Array<Scalars['String']['output']>;
  /** The combinability configuration for the promotion. */
  combinability: PromotionCombinability;
  /** List of promotion UUIDs that this promotion cannot be combined with. Takes effect only when combinability is COMBINABLE_WITH_SPECIFIC. Only one of the inclusion or exclusion arrays should be defined at a time. If both are provided, an invalid input error will be returned. */
  combinablePromotionIdsExclusion: PromotionConnection;
  /** List of promotion UUIDs that this promotion can be combined with. Used only when combinability is COMBINABLE_WITH_SPECIFIC. Only one of the inclusion or exclusion arrays should be defined at a time. If both are provided, an invalid input error will be returned. */
  combinablePromotionIdsInclusion: PromotionConnection;
  /** The description of the promotion. */
  description?: Maybe<Scalars['String']['output']>;
  /** The human readable name to identify the promotion (i.e. 70_PERCENT_OFF). */
  displayName: Scalars['String']['output'];
  /** A visibility flag that dictates whether the promotion should appear as a shortcut on the POS home screen */
  displayPosButton: Scalars['Boolean']['output'];
  /** The promotion's effects. */
  effects: Array<PromotionEffect>;
  /**
   * The Effect mode selector allows the user to specify how the promotion should handle a list of multiple effects.
   * If the effects mode is set to ALL, ALL of the effects will apply to the cart, if the effects mode is set to ONE, only ONE of the given
   * effects will be applied to the cart, whichever one happens to be match first
   */
  effectsMode: EffectsModeSelector;
  /** Determines whether the promotion is archived or active */
  isArchived: Scalars['Boolean']['output'];
  /** Determines whether Promotion is returned by the publicPromotions query. */
  isPublic: Scalars['Boolean']['output'];
  /** Legal text that specifies further details about the promotion. */
  legalText?: Maybe<Scalars['String']['output']>;
  /** Indicate the maximum discount amount to be applied to the promotion */
  maxPromotionAmount?: Maybe<Scalars['PositiveInt']['output']>;
  /** Indicate the maximum discount amount to be applied by a promotion to the cart when maxTimesApplicablePerCart is unlimited. */
  maxPromotionAmountPerCart?: Maybe<Scalars['PositiveInt']['output']>;
  /**
   * Indicate the maximum times a promotion can be applied to the cart
   * A value of null indicates that the promotion can be applied unlimited times in the cart.
   */
  maxTimesApplicablePerCart?: Maybe<Scalars['PositiveInt']['output']>;
  /** Returns metafield found by namespace and key. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The name to identify the promotion(i.e. 70POFF). */
  name: Scalars['String']['output'];
  /** The app-generated identifier of the promotion record. */
  promotionId: Scalars['UUID']['output'];
  /**
   * Ranking of promotion compared to the other promotions in the cart. It is not a required field and can be null.
   * The lower the number the higher precedence taken by the promotion on. A null ranking will take lower precendence than a promotion with a number defined.
   * In case of a tie between rank, the most updated at timestamp of the promotion will take precendence.
   * If updated_at timestamp is the same, then the lower uuid will take precedence.
   */
  ranking?: Maybe<Scalars['PositiveInt']['output']>;
  /** The list of human-readable codes that can be used to redeem the promotion. */
  redemptionCodes: PromotionRedemptionCodeConnection;
  /** Field to group together in-store variations of a single promotion for reporting purposes. */
  reportingCode?: Maybe<Scalars['ExternalID']['output']>;
  /** The list of requirements that must be met to qualify for the promotion. */
  requirements: Array<PromotionRequirement>;
  /** The date and time when the promotion was last updated. */
  updatedAt: Scalars['DateTime']['output'];
};


/** A promotion represents a discount strategy with a set of restriction criteria (requirements) and effects. */
export type PromotionCombinablePromotionIdsExclusionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** A promotion represents a discount strategy with a set of restriction criteria (requirements) and effects. */
export type PromotionCombinablePromotionIdsInclusionArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** A promotion represents a discount strategy with a set of restriction criteria (requirements) and effects. */
export type PromotionMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A promotion represents a discount strategy with a set of restriction criteria (requirements) and effects. */
export type PromotionMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** A promotion represents a discount strategy with a set of restriction criteria (requirements) and effects. */
export type PromotionRedemptionCodesArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
};

export type PromotionApplicationError = Error & {
  __typename?: 'PromotionApplicationError';
  message: Scalars['String']['output'];
  promotion: Promotion;
  redemptionCode?: Maybe<Scalars['String']['output']>;
};

/** The type of below line item. */
export enum PromotionCartBelowLineItemTarget {
  /** The delivery fee. */
  DeliveryFee = 'DELIVERY_FEE',
  /** The regulatory fee. */
  RegulatoryFee = 'REGULATORY_FEE',
  /** The service provider's overhead fee (i.e. DoorDash service fee). */
  ServiceFee = 'SERVICE_FEE'
}

/** The combinability configuration. */
export enum PromotionCombinability {
  /** The promotion can be combined with a specific set of other promotions */
  CombinableWithSpecific = 'COMBINABLE_WITH_SPECIFIC',
  /** The promotion can be combined with other promotions with no restrictions. */
  GloballyCombinable = 'GLOBALLY_COMBINABLE',
  /** The promotion cannot be combined with any other promotion. */
  NotCombinable = 'NOT_COMBINABLE'
}

/** The connection type for Promotion. */
export type PromotionConnection = {
  __typename?: 'PromotionConnection';
  /** A list of edges. */
  edges: Array<PromotionEdge>;
  /** Information to aid in pagination(i.e. hasNextPage). */
  pageInfo: PageInfo;
  /** Total count */
  totalCount: Scalars['Int']['output'];
};

/** An edge in a promotion connection. */
export type PromotionEdge = {
  __typename?: 'PromotionEdge';
  /** Count of codes/tags in the effects of each promotion when the user searches for promotedItemCodeOrTag in the promotions query. */
  countOfMenuCodesInPromotionEffects?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** Count of codes/tags in the requirements of each promotion when the user searches for promotedItemCodeOrTag in the promotions query. */
  countOfMenuCodesInPromotionRequirements?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** A cursor for use in pagination. Usually references the unique key of the node. */
  cursor: Scalars['String']['output'];
  /** The entity itself. */
  node?: Maybe<Promotion>;
};

/** A promotion effect represents the effect the promotion will have on the order. */
export type PromotionEffect = BelowLineItemPromotionEffect | ItemLevelPromotionEffect | OrderLevelPromotionEffect;

/**
 * A Promotion that has been added to the cart but effects cannot be calculated
 * since the target of the effect is not in the cart.
 *
 * Promotions with missing targets can still be used if the cart is updated to add the promotion target.
 * If an order is placed with an missing target promotion in the cart, the promotion will not be redeemed.
 *
 * This won't be returned until Promotions splits out missing effect targets from PromotionApplicationError.
 * In the meantime, missing effect targets will be returned as part of PromotionIsInvalid.
 */
export type PromotionEffectTargetNotInCart = PromotionNotAppliedReason & {
  __typename?: 'PromotionEffectTargetNotInCart';
  message: Scalars['String']['output'];
};

/**
 * The promotion associated with a loyalty offer is not found.  Check whether the loyalty offer is
 * misconfigured, or the promotion is not available for the store that the cart is localized to.
 */
export type PromotionForLoyaltyOfferNotFound = PromotionNotAppliedReason & {
  __typename?: 'PromotionForLoyaltyOfferNotFound';
  message: Scalars['String']['output'];
};

/**
 * A Promotion that has been added to the cart but effects cannot be calculated due to an error
 * when calculating the promotion's effects.
 *
 * Invalid Promotions cannot be salvaged by the customer; if this warning occurs
 * frequently, data manager should check whether the promotion was set up correctly.
 */
export type PromotionIsInvalid = PromotionNotAppliedReason & {
  __typename?: 'PromotionIsInvalid';
  message: Scalars['String']['output'];
};

/**
 * A Promotion that has been added to the cart but effects cannot be calculated
 * since one or more promotion requirement has not been satisfied.
 *
 * Unsatisfied promotions can still be used if the cart is updated to meet the requirements.
 * If an order is placed with an unsatisfied promotion in the cart, the promotion will not be redeemed.
 */
export type PromotionNotApplied = CartWarning & {
  __typename?: 'PromotionNotApplied';
  /** The code used to redeem this promotion, if applicable. */
  code?: Maybe<Scalars['String']['output']>;
  loyaltyOffer?: Maybe<LoyaltyOffer>;
  /** A message describing the errors encountered why trying to apply the promotion. */
  message: Scalars['String']['output'];
  /**
   * The Promotion Entity. This will make a machine-to-machine call to Promotions DGS
   * thereby increasing request latency
   */
  promotion?: Maybe<Promotion>;
  /**
   * The reason(s) why a promotion was not applied.  This is a mapping of promotion
   * errors being returned from Promotions Service to Cart Service.
   */
  reasons: Array<PromotionNotAppliedReason>;
};

/**
 * Reason why a promotion added to the cart is not applied.
 * As new promotion requirements & errors get added, Cart might not yet
 * recognize/ handle all possible types.
 */
export type PromotionNotAppliedReason = {
  message: Scalars['String']['output'];
};

/**
 * The promotion is not combinable causing a PromotionNotApplied Warning.
 *
 * Prompt customer to remove the non combinable promotion from the cart,
 * or have them remove all the other promotions.
 */
export type PromotionNotCombinable = PromotionNotAppliedReason & {
  __typename?: 'PromotionNotCombinable';
  message: Scalars['String']['output'];
};

export type PromotionNotFoundError = Error & {
  __typename?: 'PromotionNotFoundError';
  message: Scalars['String']['output'];
  promotionId: Scalars['UUID']['output'];
};

export type PromotionNotFoundForLoyaltyError = Error & {
  __typename?: 'PromotionNotFoundForLoyaltyError';
  loyaltyOffer: LoyaltyOffer;
  message: Scalars['String']['output'];
};

/** The promotion's applicable target entity for promo tag */
export enum PromotionPromoTagTarget {
  /** Bundle line items */
  Bundle = 'BUNDLE',
  /** Product line item */
  Product = 'PRODUCT',
  /** Product variant line items */
  ProductVariant = 'PRODUCT_VARIANT'
}

/** Type to describe the redemption code used to redeem a promotion. */
export type PromotionRedemptionCode = {
  __typename?: 'PromotionRedemptionCode';
  /** The redemption code used to redeem a promotion. */
  code: Scalars['String']['output'];
};

/** A response type used to represent paginated PromotionRedemptionCode nodes. */
export type PromotionRedemptionCodeConnection = {
  __typename?: 'PromotionRedemptionCodeConnection';
  /** A list of edges. */
  edges: Array<PromotionRedemptionCodeEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** A representation containing the node's unique key and the node itself. */
export type PromotionRedemptionCodeEdge = {
  __typename?: 'PromotionRedemptionCodeEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<PromotionRedemptionCode>;
};

/** Collection of requirement types used to validate a promotion's conditions are met. */
export type PromotionRequirement = DiningOccasionRequirement | ItemExclusionRequirement | ItemPresenceRequirement | ItemQuantityRequirement | ManagerApprovalRequirement | MaxTotalUsesPerCustomerPerDayRequirement | MaxTotalUsesPerCustomerRequirement | MaxTotalUsesPerRedemptionCodeRequirement | MaxTotalUsesRequirement | SalesChannelRequirement | SubtotalRequirement | TimeFrameRequirement | UserStatusRequirement;

/** Type to describe a promotion serialized code */
export type PromotionSerializedCode = {
  __typename?: 'PromotionSerializedCode';
  /** The serialized codes group information */
  groupInfo: PromotionSerializedCodeGroup;
  /** The redemption code */
  redemptionCode: Scalars['String']['output'];
  /** The status of the redemption code */
  status?: Maybe<Scalars['String']['output']>;
  /** The number of times that the redemption code was used */
  timesUsed?: Maybe<Scalars['NonNegativeInt']['output']>;
};

/** The promotion serialized codes group. */
export type PromotionSerializedCodeGroup = {
  __typename?: 'PromotionSerializedCodeGroup';
  /** The effective date marks the starting point from which the code becomes available for use. */
  effectiveDate: Scalars['Date']['output'];
  /** The expiration date dictates the duration during which the code remains available for use. */
  expirationDate: Scalars['Date']['output'];
  /** The promotion associated to the serialized code group */
  promotion: Promotion;
  /** The serialized codes group identifier. */
  serializedCodeGroupId: Scalars['UUID']['output'];
  /** The status of the serialized codes group */
  status?: Maybe<Scalars['String']['output']>;
};

/** Promotion validation time */
export enum PromotionValidationTime {
  /** Current Time */
  CurrentTime = 'CURRENT_TIME',
  /** Requested Time */
  RequestedTime = 'REQUESTED_TIME'
}

/** Description of signing algorithm server supports */
export type PublicKeyCredParam = {
  __typename?: 'PublicKeyCredParam';
  /** Algorithm */
  alg?: Maybe<Scalars['Int']['output']>;
  /** Type */
  type: Scalars['String']['output'];
};

/** Credential information */
export type PublicKeyCredentialDescriptor = {
  __typename?: 'PublicKeyCredentialDescriptor';
  /** Identifier of the credential */
  id: Scalars['ID']['output'];
  /** Type. Currently always 'public-key' */
  type: Scalars['String']['output'];
};

/** Amount and payment method input to purchase a gift card */
export type PurchaseGiftCardToAccountInput = {
  /** User defined name of saved payment */
  name: Scalars['String']['input'];
  /** Payment method to be charged for gift card purchase */
  paymentMethod: AuthorizePaymentMethodInput;
};

/** A union of the possible responses for purchasing a gift card */
export type PurchaseGiftCardToAccountResponse = AddSavedPaymentMethodError | GiftCardPurchaseDeclineError | GiftCardPurchaseSuccess | PaymentProcessorError | PaymentSessionNotFoundError;

export type Query = {
  __typename?: 'Query';
  /** Calculate the loyalty point impact for a potential purchase */
  calculateLoyaltyMetrics?: Maybe<CalculatedLoyaltyMetrics>;
  /** Retrieve customer's existing cart or create new empty unlocalized cart */
  cart?: Maybe<Cart>;
  /** Returns the current customer based on information in the access token */
  customer?: Maybe<Customer>;
  /**
   * Get request time and fee estimates for the delivery.
   * The estimate can also be used to check if an area is serviced.
   */
  deliveryEstimate: DeliveryEstimateResponse;
  /**
   * Get request time and fee estimates for the delivery with optional delivery validation.
   * The estimate can also be used to check if an area is serviced.
   * If customer information is provided, the customer information will be validated against the delivery provider's validation API.
   */
  deliveryEstimateWithValidation: DeliveryEstimateWithValidationResponse;
  /** Storefront or Business operation to query the available balance of a brand gift card */
  giftCardBalanceByCardNumber?: Maybe<GiftCardBalance>;
  legacyStoreByNumber?: Maybe<LegacyStore>;
  /** Look up a menu by its upload-time generated unique identifier. */
  menuById?: Maybe<Menu>;
  /** Fetches an object given its ID. */
  node?: Maybe<Node>;
  /** Lookup nodes by a list of IDs. */
  nodes: Array<Maybe<Node>>;
  /** Fetch an `Order` by its `orderId` */
  orderById?: Maybe<FullOrRedactedOrder>;
  /** Fetch an `OrderSubmission` by its `submissionId` for orders submitted using `submitOrder, submitCustomerOrder, createExternalOrder` */
  orderSubmissionById?: Maybe<OrderSubmission>;
  /** Look up orders for storefront. */
  orders: OrderConnection;
  /** Get promotion by redemption code */
  promotionByRedemptionCode?: Maybe<Promotion>;
  /** Get promotion by serialized code */
  promotionBySerializedCode?: Maybe<PromotionSerializedCode>;
  /** Query that returns an unpaginated list of only public promotions by store number. */
  publicPromotions: Array<Promotion>;
  /** Loyalty Reward available for redemption */
  redeemableLoyaltyRewardById?: Maybe<LoyaltyReward>;
  /** Storefront operation to return available saved payment methods for a registered user */
  savedPaymentMethods: CustomerSavedPaymentMethodConnection;
  /** Look up a store by its store number. This returns null if the store does not exist. */
  storeByNumber?: Maybe<Store>;
  /** A list of all stores. */
  stores: StoreConnection;
  /**
   * Search for stores within a defined radius of a geopoint position.
   * @deprecated storesByGeoPoint has been deprecated in favour of storesNearPoint.
   */
  storesByGeoPoint: StoreSearchResultConnection;
  storesDeliveringToPoint: StoreSearchResultConnection;
  /** Search for stores within a defined radius of a geopoint position. */
  storesNearPoint: StoreSearchResultConnection;
  /** Verify offers are still valid for that customer (also supports Offer Rewards) */
  validateLoyaltyOffers: ValidateLoyaltyOffersResponse;
};


export type QueryCalculateLoyaltyMetricsArgs = {
  belowLineItems?: InputMaybe<LoyaltyBelowLineItemsInput>;
  lineItems?: InputMaybe<Array<LoyaltyLineItemInput>>;
  loyaltyOfferIds?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
  storeNumber?: InputMaybe<Scalars['ExternalID']['input']>;
};


export type QueryCartArgs = {
  channel?: SalesChannel;
};


export type QueryDeliveryEstimateArgs = {
  deliveryAddress: DeliveryAddressInput;
  deliveryProvider: DeliveryProvider;
  dropoffAt?: InputMaybe<Scalars['DateTime']['input']>;
  orderSubtotal: MoneyInput;
  pickupAddress: StoreAddressInput;
  pickupAt?: InputMaybe<Scalars['DateTime']['input']>;
  storeNumber: Scalars['ExternalID']['input'];
};


export type QueryDeliveryEstimateWithValidationArgs = {
  customer?: InputMaybe<DeliveryEstimateWithValidationRecipientInput>;
  deliveryAddress: DeliveryAddressInput;
  deliveryProvider: DeliveryProvider;
  dropoffAt?: InputMaybe<Scalars['DateTime']['input']>;
  orderSubtotal: MoneyInput;
  pickupAddress: StoreAddressInput;
  pickupAt?: InputMaybe<Scalars['DateTime']['input']>;
  storeNumber: Scalars['ExternalID']['input'];
};


export type QueryGiftCardBalanceByCardNumberArgs = {
  cardNumber: Scalars['String']['input'];
  securityCode?: InputMaybe<Scalars['String']['input']>;
};


export type QueryLegacyStoreByNumberArgs = {
  storeNumber: Scalars['ExternalID']['input'];
};


export type QueryMenuByIdArgs = {
  menuId: Scalars['UUID']['input'];
};


export type QueryNodeArgs = {
  id: Scalars['ID']['input'];
};


export type QueryNodesArgs = {
  ids: Array<Scalars['ID']['input']>;
};


export type QueryOrderByIdArgs = {
  orderId: Scalars['UUID']['input'];
};


export type QueryOrderSubmissionByIdArgs = {
  submissionId: Scalars['UUID']['input'];
};


export type QueryOrdersArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  orderType?: InputMaybe<Array<OrderType>>;
  timeRange?: InputMaybe<OrderTimeQueryInput>;
};


export type QueryPromotionByRedemptionCodeArgs = {
  redemptionCode: Scalars['NonEmptyString']['input'];
};


export type QueryPromotionBySerializedCodeArgs = {
  serializedCode: Scalars['NonEmptyString']['input'];
};


export type QueryPublicPromotionsArgs = {
  storeNumber: Scalars['ExternalID']['input'];
};


export type QueryRedeemableLoyaltyRewardByIdArgs = {
  loyaltyRewardId: Scalars['ExternalID']['input'];
};


export type QuerySavedPaymentMethodsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  default?: InputMaybe<Scalars['Boolean']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  paymentMethodType?: InputMaybe<PaymentMethodType>;
};


export type QueryStoreByNumberArgs = {
  storeNumber: Scalars['ExternalID']['input'];
};


export type QueryStoresArgs = {
  acceptingOnlineOrders?: InputMaybe<Scalars['Boolean']['input']>;
  addressCity?: InputMaybe<Scalars['NonEmptyString']['input']>;
  addressPostalCode?: InputMaybe<Scalars['NonEmptyString']['input']>;
  addressState?: InputMaybe<Scalars['NonEmptyString']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  appearInStoreSearchResults?: InputMaybe<Scalars['Boolean']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  franchiseCode?: InputMaybe<Scalars['String']['input']>;
  isArchived?: InputMaybe<Scalars['Boolean']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  orderBy?: InputMaybe<StoreOrderByInput>;
  storeGroupName?: InputMaybe<Scalars['NonEmptyString']['input']>;
  storeNumber?: InputMaybe<Scalars['String']['input']>;
  storeNumbers?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};


export type QueryStoresByGeoPointArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  isArchived?: InputMaybe<Scalars['Boolean']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  maxDistance?: InputMaybe<DistanceInput>;
  occasion?: InputMaybe<DiningOccasion>;
  position: GeoJsonPointInput;
};


export type QueryStoresDeliveringToPointArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  point: GeoJsonPointInput;
  time?: InputMaybe<Scalars['DateTime']['input']>;
};


export type QueryStoresNearPointArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  maxDistance?: InputMaybe<DistanceInput>;
  occasion?: InputMaybe<DiningOccasion>;
  point: GeoJsonPointInput;
};


export type QueryValidateLoyaltyOffersArgs = {
  loyaltyOfferIds: Array<Scalars['ExternalID']['input']>;
  timezone?: InputMaybe<Scalars['Timezone']['input']>;
};

/** Error indicating that a rate limit for requesting verification codes is exceeded */
export type RateLimitExceededError = Error & {
  __typename?: 'RateLimitExceededError';
  /** Error description */
  message: Scalars['String']['output'];
};

/** Represents the List of bundle recommendations based on line items in cart */
export type RecommendedCartBundle = RecommendedCartItem & {
  __typename?: 'RecommendedCartBundle';
  /** The recommended bundle based on cartLineItems */
  bundle: Bundle;
  /** This is a value that's consumed by the recommendation engine when a recommended item is added in the cart. Unique for each item & API call. */
  recommendationCode: Scalars['ID']['output'];
  /** Confidence score for the recommendation; higher values indicate stronger relevance */
  score: Scalars['Float']['output'];
};

/** Represents Response for recommendedItemsForCart Query */
export type RecommendedCartItem = {
  /** This is a value that's consumed by the recommendation engine when a recommended item is added in the cart. Unique for each item & API call. */
  recommendationCode: Scalars['ID']['output'];
  /** Confidence score for the recommendation; higher values indicate stronger relevance */
  score: Scalars['Float']['output'];
};

/** Represents the List of product recommendations based on line items in cart */
export type RecommendedCartProduct = RecommendedCartItem & {
  __typename?: 'RecommendedCartProduct';
  /** The recommended product based on cartLineItems */
  product: Product;
  /** This is a value that's consumed by the recommendation engine when a recommended item is added in the cart. Unique for each item & API call. */
  recommendationCode: Scalars['ID']['output'];
  /** Confidence score for the recommendation; higher values indicate stronger relevance */
  score: Scalars['Float']['output'];
};

/** The set of properties of customer profile used for reconciliation */
export type ReconciliationCustomerProfile = {
  __typename?: 'ReconciliationCustomerProfile';
  /** The customer's birthday */
  birthday?: Maybe<Birthday>;
  /** Date created */
  createdAt: Scalars['DateTime']['output'];
  /** Date deactivated */
  deactivatedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Date deleted */
  deletedAt?: Maybe<Scalars['DateTime']['output']>;
  /** Customer's email */
  email?: Maybe<Scalars['EmailAddress']['output']>;
  /** The primary contact phone number for the customer. */
  phone?: Maybe<Scalars['PhoneNumber']['output']>;
  /** ClientId that was used during Customer registration, is set by IDP */
  registrationClientId?: Maybe<Scalars['String']['output']>;
  /** Date updated */
  updatedAt?: Maybe<Scalars['DateTime']['output']>;
};

/** A type to represent a delivery with redacted information. */
export type RedactedDelivery = {
  __typename?: 'RedactedDelivery';
  /** Unique ID for the delivery. */
  deliveryId: Scalars['UUID']['output'];
  estimatedDeliveryTime?: Maybe<Scalars['DateTime']['output']>;
  estimatedPickupTime?: Maybe<Scalars['DateTime']['output']>;
  status: DeliveryStatus;
  trackingUrl: Scalars['URL']['output'];
};

/** Redacted recipient details. */
export type RedactedRecipient = {
  __typename?: 'RedactedRecipient';
  /** Recipient first name. */
  firstName: Scalars['String']['output'];
};

/** Input for the redeemLoyaltyReward Storefront mutation. Input customerId is deprecated and replaced by the authenticated userId in the passport */
export type RedeemLoyaltyRewardInput = {
  /** customer identifier the reward should be redeemed for (deprecated) */
  customerId: Scalars['UUID']['input'];
  /** identifier of the LoyaltyReward entity to be redeemed. Will fail if the reward is not of the correct type */
  loyaltyRewardId: Scalars['ExternalID']['input'];
};

/** Input for the redeemLoyaltyReward Storefront mutation */
export type RedeemLoyaltyRewardOfferInput = {
  /** identifier of the LoyaltyReward entity to be redeemed. Will fail if the reward is not of the correct type */
  loyaltyRewardId: Scalars['ExternalID']['input'];
};

/** Valid Responses for the redeemLoyaltyRewardOffer mutation */
export type RedeemLoyaltyRewardOfferResponse = CouldNotRedeemLoyaltyRewardError | InsufficientLoyaltyMetricsError | RedeemLoyaltyRewardOfferSuccess;

export type RedeemLoyaltyRewardOfferSuccess = RedeemLoyaltyRewardSuccess & {
  __typename?: 'RedeemLoyaltyRewardOfferSuccess';
  loyaltyOffer: LoyaltyOffer;
  loyaltyReward: LoyaltyReward;
};

/** Input for redeeming reward products only (see LoyaltyRewardProduct types in the redeemableLoyaltyRewards query) */
export type RedeemLoyaltyRewardProductInput = {
  /** identifier of the LoyaltyRewardProduct entity to be redeemed. Will fail if the reward is not of the correct type */
  loyaltyRewardId: Scalars['ExternalID']['input'];
};

/** All possible responses from the redeemLoyaltyRewardProduct mutation */
export type RedeemLoyaltyRewardProductResponse = CouldNotRedeemLoyaltyRewardError | InsufficientLoyaltyMetricsError | RedeemLoyaltyRewardProductSuccess;

/** Return the details of the redeemed reward product */
export type RedeemLoyaltyRewardProductSuccess = RedeemLoyaltyRewardSuccess & {
  __typename?: 'RedeemLoyaltyRewardProductSuccess';
  /** The redeemed LoyaltyRewardProduct */
  loyaltyReward: LoyaltyRewardProduct;
};

export type RedeemLoyaltyRewardResponse = CouldNotRedeemLoyaltyRewardError | InsufficientLoyaltyMetricsError | RedeemLoyaltyRewardOfferSuccess;

export type RedeemLoyaltyRewardSuccess = {
  loyaltyReward: LoyaltyReward;
};

/** Optional sorting crieria for the redeemableCustomerLoyaltyOffers query */
export type RedeemableCustomerLoyaltyOffersOrderByInput = {
  /** Sort by when the offer's availability ends */
  endTime?: InputMaybe<Sort>;
  /** Default value. Use the sort order defined by the loyalty provider */
  provider?: InputMaybe<Sort>;
  /** Sort by the tier of the offer */
  tier?: InputMaybe<Sort>;
};

/** Optional sorting crieria for the redeemableLoyaltyOffers query */
export type RedeemableLoyaltyOfferOrderByInput = {
  /** Sort by when the offer's availability ends */
  endTime?: InputMaybe<Sort>;
  /** Default value. Use the sort order defined by the loyalty provider */
  provider?: InputMaybe<Sort>;
  /** Sort by the tier of the offer */
  tier?: InputMaybe<Sort>;
};

export type RedemptionCodeAlreadyUsedError = Error & {
  __typename?: 'RedemptionCodeAlreadyUsedError';
  message: Scalars['String']['output'];
  redemptionCode?: Maybe<Scalars['String']['output']>;
};

/** The redemption code associated with a promotion is not found. Check whether the promotion is misconfigured, or the redemption code is not available for the store that the cart is localized to. */
export type RedemptionCodeNotFound = PromotionNotAppliedReason & {
  __typename?: 'RedemptionCodeNotFound';
  /** The specific redemption code that could not be found. */
  code: Scalars['String']['output'];
  /** Message provides details on why the redemption code associated with a promotion was not found. */
  message: Scalars['String']['output'];
};

export type RedemptionCodeNotFoundError = Error & {
  __typename?: 'RedemptionCodeNotFoundError';
  message: Scalars['String']['output'];
  redemptionCode?: Maybe<Scalars['String']['output']>;
};

/** Session unique identifier */
export type RefreshPaymentSessionInput = {
  /** Session unique identifier */
  sessionId: Scalars['ID']['input'];
};

export type RefreshPaymentSessionResponse = PaymentProcessorError | PaymentSessionNotFoundError | UnsupportedPaymentProcessorOperationError | UpdatePaymentSessionSuccess;

/** An error indicating refunds are now configured for the associated organization. */
export type RefundsNotAllowedForOrgError = Error & {
  __typename?: 'RefundsNotAllowedForOrgError';
  /** The error message. */
  message: Scalars['String']['output'];
  /** The provided order ID. */
  orderId: Scalars['UUID']['output'];
};

/** Information about relying party */
export type RelyingPartyInformation = {
  __typename?: 'RelyingPartyInformation';
  /** Relying party identifier */
  id?: Maybe<Scalars['ID']['output']>;
  /** Relying party name */
  name: Scalars['String']['output'];
};

export type RemoveCartPaymentsInput = {
  /**
   * The list of cartPaymentIds for the cart payments you want to remove.
   * If empty, all tokens on the cart will be removed.
   */
  cartPaymentIds?: Array<Scalars['UUID']['input']>;
  channel?: SalesChannel;
};

export type RemoveCartPaymentsResponse = RemoveCartPaymentsSuccess;

export type RemoveCartPaymentsSuccess = {
  __typename?: 'RemoveCartPaymentsSuccess';
  cart: Cart;
};

/** Response when a favorite item is removed without error */
export type RemoveCustomerFavoriteItemSuccess = {
  __typename?: 'RemoveCustomerFavoriteItemSuccess';
  /** The removed favorite item's ID */
  favoriteItemId: Scalars['UUID']['output'];
};

/** Response when a favorite order is removed without error */
export type RemoveCustomerFavoriteOrderSuccess = {
  __typename?: 'RemoveCustomerFavoriteOrderSuccess';
  /** The removed favorite order's ID */
  favoriteOrderId: Scalars['UUID']['output'];
};

/** Response when a favorite store is removed without error */
export type RemoveCustomerFavoriteStoreSuccess = {
  __typename?: 'RemoveCustomerFavoriteStoreSuccess';
  /** The removed favorite store's ID */
  favoriteStoreId: Scalars['UUID']['output'];
};

/** Input to remove a favorite item */
export type RemoveFavoriteItemInput = {
  /** The favorite item's ID */
  favoriteItemId: Scalars['UUID']['input'];
};

/** Response when a favorite item is removed */
export type RemoveFavoriteItemResponse = CustomerNotFoundError | FavoriteItemNotFoundError | RemoveCustomerFavoriteItemSuccess;

/** Input to remove a favorite order */
export type RemoveFavoriteOrderInput = {
  /** The favorite order's ID */
  favoriteOrderId: Scalars['UUID']['input'];
};

/** Response when a favorite order is removed */
export type RemoveFavoriteOrderResponse = CustomerNotFoundError | FavoriteOrderNotFoundError | RemoveCustomerFavoriteOrderSuccess;

/** Input to remove a favorite store */
export type RemoveFavoriteStoreInput = {
  /** The favorite store's ID */
  favoriteStoreId: Scalars['UUID']['input'];
};

/** Response when a favorite store is removed */
export type RemoveFavoriteStoreResponse = CustomerNotFoundError | FavoriteStoreNotFoundError | RemoveCustomerFavoriteStoreSuccess;

export type RemoveLineItemsFromCartError = Error & {
  __typename?: 'RemoveLineItemsFromCartError';
  errors: Array<LineItemNotFoundError>;
  message: Scalars['String']['output'];
};

export type RemoveLineItemsFromCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  /** The list of lineItem IDs for the line items you want to remove. */
  ids: Array<Scalars['UUID']['input']>;
};

export type RemoveLineItemsFromCartResponse = RemoveLineItemsFromCartError | RemoveLineItemsFromCartSuccess;

export type RemoveLineItemsFromCartSuccess = {
  __typename?: 'RemoveLineItemsFromCartSuccess';
  cart: Cart;
  removedLineItems: Array<CartLineItem>;
};

export type RemoveMetafieldsFromCartInput = {
  channel?: SalesChannel;
  metafields?: InputMaybe<Array<MetafieldReferenceInput>>;
};

export type RemoveMetafieldsFromCartResponse = RemoveMetafieldsFromCartSuccess;

export type RemoveMetafieldsFromCartSuccess = {
  __typename?: 'RemoveMetafieldsFromCartSuccess';
  cart: Cart;
  removedMetafields: Array<Metafield>;
};

/** Input for removing offers in a cart. */
export type RemoveOfferFromCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  /** The id of the offer */
  loyaltyOfferId: Scalars['ExternalID']['input'];
  /**
   * The number of instances of the offer to remove.
   *
   * If undefined or null, or if the indicated quantity exceeds the number of instances the offer is in the cart, all instances of the offer will be removed. Otherwise, only the indicated quantity will be removed.
   *
   * Example: The customer has 2 "Free Chicken Sandwich" offers in the cart. Calling the mutation with a quantity of 1 will remove 1 instance of the offer, but there would still be 1 "Free Chicken Sandwich" offer in the cart.
   */
  quantity?: InputMaybe<Scalars['PositiveInt']['input']>;
};

export type RemoveOfferFromCartResponse = OfferNotFoundInCartError | RemoveOfferFromCartSuccess;

export type RemoveOfferFromCartSuccess = {
  __typename?: 'RemoveOfferFromCartSuccess';
  cart: Cart;
};

/** Input for removePasskey mutation */
export type RemovePasskeyInput = {
  /** Unique identifier of the passkey to be removed */
  passkeyId: Scalars['UUID']['input'];
};

/** Represents response to removePasskey */
export type RemovePasskeyResponse = CustomerNotFoundError | PasskeyNotFoundError | RemovePasskeySuccess;

/** Represents successful result of removePasskey/removeCustomerPasskey processing */
export type RemovePasskeySuccess = {
  __typename?: 'RemovePasskeySuccess';
  /** The identifier of the passkey successfully removed */
  passkeyId: Scalars['UUID']['output'];
};

export type RemovePromoCodeFromCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  code: Scalars['NonEmptyString']['input'];
};

export type RemovePromoCodeFromCartResponse = PromoCodeNotFoundInCartError | RemovePromoCodeFromCartSuccess;

export type RemovePromoCodeFromCartSuccess = {
  __typename?: 'RemovePromoCodeFromCartSuccess';
  cart: Cart;
};

/** An error for a payment rename operation */
export type RenameSavedPaymentMethodError = Error & {
  __typename?: 'RenameSavedPaymentMethodError';
  /** Error message */
  message: Scalars['String']['output'];
};

/** A rename payment method input type */
export type RenameSavedPaymentMethodInput = {
  /** The payment method name */
  name: Scalars['String']['input'];
  /** The payment method identifier */
  paymentMethodId: Scalars['String']['input'];
};

/** A union of the possible responses for renaming a saved payment method */
export type RenameSavedPaymentMethodResponse = RenameSavedPaymentMethodError | RenameSavedPaymentMethodSuccess;

/** A successful payment method rename */
export type RenameSavedPaymentMethodSuccess = {
  __typename?: 'RenameSavedPaymentMethodSuccess';
  /** The saved payment method details */
  paymentMethod?: Maybe<CustomerSavedPaymentMethod>;
};

export type RequestIdentifierChangeError = Error & {
  __typename?: 'RequestIdentifierChangeError';
  message: Scalars['String']['output'];
};

export type RequestIdentifierChangeInput = {
  newEmail?: InputMaybe<Scalars['EmailAddress']['input']>;
  newPhone?: InputMaybe<Scalars['PhoneNumber']['input']>;
};

export type RequestIdentifierChangeResponse = CustomerProfileRequirementError | RateLimitExceededError | RequestIdentifierChangeError | RequestIdentifierChangeSuccess;

export type RequestIdentifierChangeSuccess = {
  __typename?: 'RequestIdentifierChangeSuccess';
  customer: Customer;
};

/** Represents error result to requestIdentifierVerification or requestCustomerIdentifierVerification */
export type RequestIdentifierVerificationError = Error & {
  __typename?: 'RequestIdentifierVerificationError';
  /** Error description */
  message: Scalars['String']['output'];
};

/** Input for requestIdentifierVerification */
export type RequestIdentifierVerificationInput = {
  /** Identifier to be verified */
  identifier: Scalars['String']['input'];
  /** Type of Identifier to be verified */
  identifierType: CustomerIdentifierType;
  /** Type of the verification process OTP based or MagicLink based */
  processType: VerificationProcessType;
};

/** Represents response to requestIdentifierVerification */
export type RequestIdentifierVerificationResponse = RequestIdentifierVerificationError | RequestIdentifierVerificationSuccess;

/** Represents successful result to requestIdentifierVerification or requestCustomerIdentifierVerification */
export type RequestIdentifierVerificationSuccess = {
  __typename?: 'RequestIdentifierVerificationSuccess';
  /** Customer for whom verification was requested */
  customer: Customer;
};

/** Failed operation due to multiple requests in flight for the same order and status combination. */
export type RequestInFlightError = Error & {
  __typename?: 'RequestInFlightError';
  /** The error message. */
  message: Scalars['String']['output'];
  /** Associated order ID. */
  orderId: Scalars['UUID']['output'];
};

/** Represents an error during requestPasskeyAuthentication processing */
export type RequestPasskeyAuthenticationError = Error & {
  __typename?: 'RequestPasskeyAuthenticationError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

/** Input for requestPasskeyAuthentication mutation */
export type RequestPasskeyAuthenticationInput = {
  /** If a brand want to track a guest actor into a registered customer, this field should be set to value of sub claim of the guest token */
  guestCustomerId?: InputMaybe<Scalars['UUID']['input']>;
  /** Either email or phone, whatever is used as customer's identifier for specific brand */
  identifier: Scalars['NonEmptyString']['input'];
  /** Origin to override default rpID for passkeys. e.g https://example.com */
  origin?: InputMaybe<Scalars['NonEmptyString']['input']>;
};

/** Represents an error in input for requestPasskeyAuthentication mutation */
export type RequestPasskeyAuthenticationInputError = Error & {
  __typename?: 'RequestPasskeyAuthenticationInputError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

/** Represents response to requestPasskeyAuthentication */
export type RequestPasskeyAuthenticationResponse = NoPasskeyError | RequestPasskeyAuthenticationError | RequestPasskeyAuthenticationInputError | RequestPasskeyAuthenticationSuccess;

/** Represents successful result of requestPasskeyAuthentication processing */
export type RequestPasskeyAuthenticationSuccess = {
  __typename?: 'RequestPasskeyAuthenticationSuccess';
  /** Passkey Credentials */
  allowCredentials: Array<PublicKeyCredentialDescriptor>;
  /** Challenge */
  challenge: Scalars['String']['output'];
  /** Relying party identifier */
  rpId: Scalars['ID']['output'];
  /** Timeout */
  timeout?: Maybe<Scalars['Int']['output']>;
  /** User verification */
  userVerification?: Maybe<Scalars['String']['output']>;
};

/** Input for requestPasskeySetup mutation */
export type RequestPasskeySetupInput = {
  /** Origin to override default rpID for passkeys. e.g https://example.com */
  origin?: InputMaybe<Scalars['NonEmptyString']['input']>;
};

/** Represents response to requestPasskeySetup */
export type RequestPasskeySetupResponse = CustomerNotFoundError | RequestPasskeySetupSuccess;

/** Represents successful result of requestPasskeySetup processing */
export type RequestPasskeySetupSuccess = {
  __typename?: 'RequestPasskeySetupSuccess';
  /** Attestation response option . “direct” means full attestation. “none” means attestation is not full. “indirect” means attestation is anonymized. We currently support only “none” */
  attestation?: Maybe<Scalars['String']['output']>;
  /** Authenticator selection preferences */
  authenticatorSelection?: Maybe<AuthenticatorSelection>;
  /** Challenge */
  challenge: Scalars['String']['output'];
  /** List of credentials that were already registered to the customer to preventing double registration of the same authenticator */
  excludeCredentials: Array<PublicKeyCredentialDescriptor>;
  /** Map of extensions */
  extensions?: Maybe<ExtensionInformation>;
  /** A list of signing algorithms the server supports */
  pubKeyCredParams: Array<PublicKeyCredParam>;
  /** Relying party */
  rp: RelyingPartyInformation;
  /** Timeout */
  timeout?: Maybe<Scalars['Int']['output']>;
  /** User */
  user: UserInformation;
};

/** Error during requestReauthentication or requestCustomerReauthentication processing */
export type RequestReauthenticationError = Error & {
  __typename?: 'RequestReauthenticationError';
  /** Message indicating error reason */
  message: Scalars['String']['output'];
};

/** Represents response to requestReauthentication */
export type RequestReauthenticationResponse = RequestReauthenticationError | RequestReauthenticationSuccess;

/** Indicates a successful outcome of requestReauthentication or requestCustomerReauthentication processing */
export type RequestReauthenticationSuccess = {
  __typename?: 'RequestReauthenticationSuccess';
  /** The code for reauthentication */
  code: Scalars['String']['output'];
  /** Customer record */
  customer: Customer;
};

export type ResetCartInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
};

export type ResetCartResponse = ResetCartSuccess;

export type ResetCartSuccess = {
  __typename?: 'ResetCartSuccess';
  cart: Cart;
};

/** A sales channel represents the avenue or means by which a customer is placing an order within the platform. This may be a platform (web, mobile), application (kiosk), or location (in store, pos). */
export enum SalesChannel {
  /** Android */
  Android = 'ANDROID',
  /** Call Center */
  CallCenter = 'CALL_CENTER',
  /** Deliveroo */
  Deliveroo = 'DELIVEROO',
  /** DoorDash */
  Doordash = 'DOORDASH',
  /** Grubhub */
  Grubhub = 'GRUBHUB',
  /** iOS */
  Ios = 'IOS',
  /** Just Eat */
  JustEat = 'JUST_EAT',
  /** Kiosk */
  Kiosk = 'KIOSK',
  /** Mobile */
  Mobile = 'MOBILE',
  /** POS */
  Pos = 'POS',
  /** Uber Eats */
  Ubereats = 'UBEREATS',
  /** Web */
  Web = 'WEB'
}

/** A requirement that defines the sales channels of promotion is valid for (i.e. web, mobile, etc). */
export type SalesChannelRequirement = {
  __typename?: 'SalesChannelRequirement';
  /** A list of valid salesChannels. */
  salesChannels: Array<SalesChannel>;
};

/**
 * Promotion is not satisfied due to the cart sales channel not being valid for the promotion.
 * E.g. The customer is attempting to use an in-store POS/KIOSK-only promo on an online WEB order.
 * Remove the promotion from the cart & notify the customer.
 */
export type SalesChannelRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'SalesChannelRequirementNotMet';
  message: Scalars['String']['output'];
  salesChannels: Array<SalesChannel>;
};

/** A saved bank card */
export type SavedBankCard = SavedPaymentMethod & {
  __typename?: 'SavedBankCard';
  /** The card type of the payment method */
  cardType?: Maybe<BankCardType>;
  /** Defines whether the method is default for the customer */
  default: Scalars['Boolean']['output'];
  /** Card expiration month */
  expiryMonth?: Maybe<Scalars['TwoDigitMonth']['output']>;
  /** Card expiration year (two digits) */
  expiryYear?: Maybe<Scalars['TwoDigitYear']['output']>;
  /** Url to the image that visually represents the saved card */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Last four digits of the payment method */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** User-supplied nickname for the saved card. */
  name?: Maybe<Scalars['String']['output']>;
  /** The payment method identifier */
  paymentMethodId: Scalars['String']['output'];
  /** A union of the possible payment processor data values for a saved payment */
  paymentProcessorSavedPaymentData?: Maybe<PaymentProcessorSavedPaymentData>;
  /** Card zip or postal code */
  postalCode?: Maybe<Scalars['PostalCode']['output']>;
  /** A timestamp deadline for requiring security code re-entry */
  requiresSecurityCodeBy?: Maybe<Scalars['DateTime']['output']>;
};

/** A saved gift card */
export type SavedGiftCard = SavedPaymentMethod & {
  __typename?: 'SavedGiftCard';
  /** The gift card available balance */
  balance?: Maybe<GiftCardBalance>;
  /** Defines whether the method is default for the customer */
  default: Scalars['Boolean']['output'];
  /** Card expiration month */
  expiryMonth?: Maybe<Scalars['TwoDigitMonth']['output']>;
  /** Card expiration year (two digits) */
  expiryYear?: Maybe<Scalars['TwoDigitYear']['output']>;
  /** Url to the image that visually represents the saved card */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Last four digits of the payment method */
  lastFour?: Maybe<Scalars['String']['output']>;
  /** User-supplied nickname for the saved card. */
  name?: Maybe<Scalars['String']['output']>;
  /** The payment method identifier */
  paymentMethodId: Scalars['String']['output'];
  /** A boolean defining if the gift card requires a security code or pin */
  requiresSecurityCode: Scalars['Boolean']['output'];
};

/** The common parameters of a saved payment method */
export type SavedPaymentMethod = {
  /** Defines whether the method is default for the customer */
  default: Scalars['Boolean']['output'];
  /** Card expiration month */
  expiryMonth?: Maybe<Scalars['TwoDigitMonth']['output']>;
  /** Card expiration year (two digits) */
  expiryYear?: Maybe<Scalars['TwoDigitYear']['output']>;
  /** Url to the image that visually represents the saved card */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** User-supplied nickname for the saved card. */
  name?: Maybe<Scalars['String']['output']>;
  /** The payment method identifier */
  paymentMethodId: Scalars['String']['output'];
};

/** A selected default modifier and weight of a variant. */
export type SelectedDefaultModifier = {
  __typename?: 'SelectedDefaultModifier';
  /** Data for determining whether this modifier is available for sale. */
  availability: ItemAvailability;
  /**
   * Indicate if this modifier has been flagged as blackout for this store. Blacked out items are those that are removed from sale by store management for operational reasons.
   * @deprecated Use 'blackoutExpiry' instead. If blackoutExpiry is null, the modifier is not in black out.
   */
  blackout: Scalars['Boolean']['output'];
  /** The time at which 'blackout' will expire. If null, the modifier is not in black out. */
  blackoutExpiry?: Maybe<Scalars['DateTime']['output']>;
  /** Unique identifier defined by the brand for this modifier */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Brand-provided keywords used to denote this modifier as part of some classification of modifiers. E.g 'vegetarian' */
  brandTags: Array<Scalars['String']['output']>;
  /** The images for this modifier. */
  images: Array<Image>;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The brand-provided, stable identifier for the product modifier. Must be unique to the menu. */
  modifierCode: Scalars['ExternalID']['output'];
  /** The customer-facing display name of the product modifier. */
  name?: Maybe<Scalars['String']['output']>;
  /** The primary image for this modifier. */
  primaryImage?: Maybe<Image>;
  /** Keywords used to identify a modifier as potentially being eligible for particular promotions. */
  promoTags: Array<Scalars['String']['output']>;
  /** The list of weights available to to the product modifier. */
  weight: SelectedDefaultModifierWeight;
};


/** A selected default modifier and weight of a variant. */
export type SelectedDefaultModifierMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A selected default modifier and weight of a variant. */
export type SelectedDefaultModifierMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A selected default modifier weight of a variant. */
export type SelectedDefaultModifierWeight = {
  __typename?: 'SelectedDefaultModifierWeight';
  /** Unique identifier defined by the brand for this modifier weight */
  brandDistinctAttribute1?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier weight */
  brandDistinctAttribute2?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Unique identifier defined by the brand for this modifier weight */
  brandDistinctAttribute3?: Maybe<Scalars['NonEmptyString']['output']>;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The brand-provided, stable identifier for the product. Must be unique to the menu. */
  modifierWeightCode: Scalars['ExternalID']['output'];
  /** The customer-facing display name of the modifier weight. */
  name?: Maybe<Scalars['String']['output']>;
  /** The nutrition information of the modifier weight. */
  nutritionInformation: Array<Scalars['String']['output']>;
  /** The price of applying the weight. */
  price: Money;
  /** The numerical value representing the weight. */
  value: Scalars['NonNegativeFloat']['output'];
};


/** A selected default modifier weight of a variant. */
export type SelectedDefaultModifierWeightMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A selected default modifier weight of a variant. */
export type SelectedDefaultModifierWeightMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A Modifier represents the modifier that is made at the slot level. */
export type SelectedModifier = {
  __typename?: 'SelectedModifier';
  /** The brand-provided, stable identifier for the product modifier. Must be unique to the menu. */
  modifierCode: Scalars['ExternalID']['output'];
  /** The customer-facing display name of the product modifier. */
  name?: Maybe<Scalars['String']['output']>;
  /** The list of weights available to to the product modifier. */
  weight: SelectedModifierWeight;
};

/** A ModifierWeight represents the degree to which a modifier should be applied. */
export type SelectedModifierWeight = {
  __typename?: 'SelectedModifierWeight';
  /** The brand-provided, stable identifier for the product. Must be unique to the menu. */
  modifierWeightCode: Scalars['ExternalID']['output'];
  /** The customer-facing display name of the modifier weight. */
  name?: Maybe<Scalars['String']['output']>;
  /** The price of applying the weight. */
  price: Money;
  /** The numerical value representing the weight. */
  value: Scalars['NonNegativeFloat']['output'];
};

/** A selected option for a variant, linking an option type with its chosen value */
export type SelectedOptionValue = {
  __typename?: 'SelectedOptionValue';
  /** The option type that was selected */
  optionType: OptionType;
  /** The specific value that was chosen for this option type */
  optionValue: OptionValue;
};

/** A Slot represents the type of modifications available for the product variant. */
export type SelectedSlot = {
  __typename?: 'SelectedSlot';
  /** The list of modifiers available to the modifier slot. */
  modifiers: Array<SelectedModifier>;
  /** The customer-facing display name of the modifier slot. */
  name?: Maybe<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the modifier slot. Must be unique to the menu. */
  slotCode: Scalars['ExternalID']['output'];
  /** Indicates how much additional $ the customer is being charge for all modifiers in the slot */
  upcharge?: Maybe<Money>;
};

export type SelectedSlotInput = {
  /** The Modifier id */
  modifierCode: Scalars['ExternalID']['input'];
  /** The selected weight */
  modifierWeightCode: Scalars['ExternalID']['input'];
  /** The Slot id */
  slotCode: Scalars['ExternalID']['input'];
};

export type SetCartDonationInput = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  donationAmount?: InputMaybe<MoneyInput>;
  donationBeneficiaryId: Scalars['UUID']['input'];
};

export type SetCartDonationResponse = BeneficiaryNotFoundError | SetCartDonationSuccess;

export type SetCartDonationSuccess = {
  __typename?: 'SetCartDonationSuccess';
  cart: Cart;
};

export type SetCartHandoffModeInput = {
  channel?: SalesChannel;
  curbsideVehicle?: InputMaybe<CurbsideVehicleHandoffInput>;
  mode?: InputMaybe<HandoffMode>;
};

export type SetCartHandoffModeResponse = SetCartHandoffModeSuccess;

/** The handoff mode was successfully set */
export type SetCartHandoffModeSuccess = {
  __typename?: 'SetCartHandoffModeSuccess';
  /** The cart */
  cart: Cart;
};

/** An error for a payment default operation */
export type SetDefaultSavedPaymentMethodError = Error & {
  __typename?: 'SetDefaultSavedPaymentMethodError';
  /** Error message */
  message: Scalars['String']['output'];
};

/** A payment method default input type */
export type SetDefaultSavedPaymentMethodInput = {
  /** The payment method identifier */
  paymentMethodId: Scalars['String']['input'];
};

/** A union of the possible responses for setting a payment method as default */
export type SetDefaultSavedPaymentMethodResponse = SetDefaultSavedPaymentMethodError | SetDefaultSavedPaymentMethodSuccess;

/** A successful defaulting of a payment method */
export type SetDefaultSavedPaymentMethodSuccess = {
  __typename?: 'SetDefaultSavedPaymentMethodSuccess';
  /** The saved payment method details */
  paymentMethod?: Maybe<CustomerSavedPaymentMethod>;
};

/**
 * Cybersource specific inputs required to setup fraud protection (Cybersource's "Device Data Collection")
 * https://developer.cybersource.com/docs/cybs/en-us/payer-authentication/developer/all/so/payer-auth/pa2-ccdc-setup-intro.html
 *
 * Either 'transientToken' or 'googlePayToken' must be provided for BANK_CARD and GOOGLE_PAY payments respectively
 */
export type SetupPaymentFraudProtectionCybersourceInput = {
  /**
   * The payment token returned by the 'onPaymentAuthorized' callback of the Google Pay SDK under 'paymentData.paymentMethodData.tokenizationData.token'
   * https://developers.google.com/pay/api/web/reference/response-objects#PaymentData
   */
  googlePayToken?: InputMaybe<Scalars['String']['input']>;
  /** The JWT returned by the Cybersource SDK's tokenization API representing the customer's card details */
  transientToken?: InputMaybe<Scalars['String']['input']>;
};

export type SetupPaymentFraudProtectionCybersourceInputTokenConflictError = Error & {
  __typename?: 'SetupPaymentFraudProtectionCybersourceInputTokenConflictError';
  message: Scalars['String']['output'];
};

/**
 * Prerequisite information to perform Cybersource 'Device Data Collection'
 * https://developer.cybersource.com/docs/cybs/en-us/payer-authentication/developer/all/so/payer-auth/pa2-ccdc-ddc-intro.html
 */
export type SetupPaymentFraudProtectionCybersourceSuccess = {
  __typename?: 'SetupPaymentFraudProtectionCybersourceSuccess';
  accessToken: Scalars['String']['output'];
  deviceDataCollectionUrl: Scalars['URL']['output'];
};

/** Data required to setup fraud protection */
export type SetupPaymentFraudProtectionInput = {
  /** PaymentProcessor specific input */
  processor: SetupPaymentFraudProtectionProcessorInput;
  /** Unique identifier for the payment session */
  sessionId?: InputMaybe<Scalars['ID']['input']>;
};

/** PaymentProcessors which support setup fraud protection */
export enum SetupPaymentFraudProtectionProcessor {
  Cybersource = 'CYBERSOURCE',
  Cybersourcem = 'CYBERSOURCEM'
}

/** PaymentProcessor specific inputs required to setup fraud protection */
export type SetupPaymentFraudProtectionProcessorInput = {
  /** Cybersource specific input */
  cybersource?: InputMaybe<SetupPaymentFraudProtectionCybersourceInput>;
  /** Cybersource Mock specific input */
  cybersourcem?: InputMaybe<SetupPaymentFraudProtectionCybersourceInput>;
  /** The identifier of the payment method (saved payment) persisted at a previous authorization if customer desired so */
  paymentMethodId?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** PaymentProcessor being used. The corresponding '[processorType]' field must also be provided */
  processorType: SetupPaymentFraudProtectionProcessor;
};

/** A union of response types for fraud protection setup */
export type SetupPaymentFraudProtectionResponse = CybersourceTransientTokenExpiredError | CybersourceTransientTokenInvalidError | DuplicatePaymentOperationError | PaymentMethodMismatchError | PaymentProcessorError | PaymentSessionNotFoundError | SetupPaymentFraudProtectionCybersourceInputTokenConflictError | SetupPaymentFraudProtectionCybersourceSuccess | UnsupportedPaymentProcessorOperationError;

/** A Slot represents the type of modifications available for the product variant. */
export type Slot = HasMetafields & {
  __typename?: 'Slot';
  /** Brand-provided keywords used to denote this slot as part of some classification of slots. */
  brandTags: Array<Scalars['String']['output']>;
  /** The maximum number of modifier selections allowed for the variant slot. */
  maxAllowedSelections?: Maybe<Scalars['PositiveInt']['output']>;
  /** The max modifier weight for the variant-slot. This value is inclusive. */
  maxModifierWeight?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** Query a single metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** Query a paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The minimum number of modifier selections allowed for the variant slot. */
  minAllowedSelections: Scalars['NonNegativeInt']['output'];
  /** The min modifier weight for the variant-slot. */
  minModifierWeight: Scalars['NonNegativeFloat']['output'];
  /** The list of modifiers available to the modifier slot. */
  modifiers: Array<Modifier>;
  /** The customer-facing display name of the modifier slot. */
  name?: Maybe<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the modifier slot. Must be unique to the menu. */
  slotCode: Scalars['ExternalID']['output'];
  /**
   * Each price range defines a price to apply to modifiers selected from this slot when the total selected modifier weight is within the given range.
   * For example, if the base price for pizza toppings is $0.85, and you want to offer a product where the user gets the first two toppings free, you
   * can configure a range from 0 to 2, and a range from 2 to infinity, where modifiers in the first range cost nothing and modifiers in the second
   * range cost $0.85.
   */
  weightPriceRanges: Array<SlotPriceRange>;
};


/** A Slot represents the type of modifications available for the product variant. */
export type SlotMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A Slot represents the type of modifications available for the product variant. */
export type SlotMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** A Slot represents the type of modifications available for the product variant. */
export type SlotModifiersArgs = {
  modifierCodes?: InputMaybe<Array<Scalars['ExternalID']['input']>>;
};

/** The type of the range pricing for a slot. */
export type SlotPriceRange = {
  __typename?: 'SlotPriceRange';
  /** The flag that specifies whether the modifier weight upcharge should be applied. */
  applyModifierWeightUpcharge: Scalars['Boolean']['output'];
  /**
   * Per-weight-value cost in given range. For example, given the following price ranges:
   *
   *   0-2 => $1.00
   *
   *   2-8 => $1.50
   *
   * If you were to calculate the price of ordering 5 modifiers, it would be calculated as:
   *
   * (0,2] => 2 * $1.00 => $2.00
   *
   * (2,5] => 3 * $1.50 => $4.50
   *
   * Total: $2.00 + $4.50 => $6.50
   */
  price: Money;
  /** The end of the range. This value is inclusive. */
  rangeEnd?: Maybe<Scalars['NonNegativeFloat']['output']>;
  /** The start of the range. This value is exclusive. */
  rangeStart: Scalars['NonNegativeFloat']['output'];
};

/** Slot Requirement */
export type SlotRequirement = {
  __typename?: 'SlotRequirement';
  /** Slot Code */
  slotCode: Scalars['String']['output'];
  /** Slot requirement id */
  slotRequirementId: Scalars['UUID']['output'];
  /** Modifier Weight */
  weight: Scalars['PositiveFloat']['output'];
};

/** An enum used to indicate the direction of result ordering */
export enum Sort {
  /** Order results in ascending order */
  Asc = 'ASC',
  /** Order results in descending order */
  Desc = 'DESC'
}

export type SparseSelectedModifierSlot = {
  __typename?: 'SparseSelectedModifierSlot';
  modifierCode: Scalars['ExternalID']['output'];
  modifierWeightCode: Scalars['ExternalID']['output'];
  slotCode: Scalars['ExternalID']['output'];
};

/** Sepcific Slot Modifier Effect */
export type SpecificModifierEffect = {
  __typename?: 'SpecificModifierEffect';
  /** Modifier Effect */
  modifierEffect: ModifierPricingEffect;
  /** Modifier effect id */
  modifierEffectId: Scalars['UUID']['output'];
  /** Modifiers */
  modifiers: Array<PromoModifier>;
  /** Slot Code */
  slotCode: Scalars['String']['output'];
  /** Modifier Weight */
  weight: Scalars['NonNegativeFloat']['output'];
};

/** An error indicating split payments are not allowed. This can be configured in brand settings. */
export type SplitPaymentNotAllowedError = Error & {
  __typename?: 'SplitPaymentNotAllowedError';
  /** The error message. */
  message: Scalars['String']['output'];
};

/**
 * When using CASH / CARD or CARD ON DELIVERY, if ORG setting disallows split payment, the disallowed payments will be returned in this conflict.
 * By disallowing split payments, will result in only a single payment method being allowed.
 */
export type SplitPaymentsNotAllowed = OrderabilityConflict & {
  __typename?: 'SplitPaymentsNotAllowed';
  /** The payments causing split payments to be disallowed */
  disallowedMethods: Array<CartPaymentMethod>;
  /** Error Message */
  message: Scalars['String']['output'];
};

/** The customer starting the challenge and the challenge they want to start */
export type StartLoyaltyChallengeInput = {
  customerId: Scalars['UUID']['input'];
  loyaltyChallengeId: Scalars['ExternalID']['input'];
};

/** Success or failure of the startLoyaltyChallenge mutation */
export type StartLoyaltyChallengeResponse = LoyaltyChallengeNotFoundError | StartLoyaltyChallengeSuccess;

/** Indicates the challenge was successfully started and the user can begin making progress on the challenge */
export type StartLoyaltyChallengeSuccess = {
  __typename?: 'StartLoyaltyChallengeSuccess';
  loyaltyChallenge: LoyaltyChallenge;
};

/** Represents a store that contains devices and configurations. */
export type Store = Node & {
  __typename?: 'Store';
  /** Flag indicating if this store is currently accepting Online Orders. */
  acceptingOnlineOrders: Scalars['Boolean']['output'];
  /** The store's physical address. */
  address: StoreAddress;
  allDeliveryProviderEstimates: Array<StoreDeliveryProviderEstimate>;
  /** Flag to dictate if future orders are allowed. */
  allowsFutureOrders: Scalars['Boolean']['output'];
  /** Flag indicating if this store should appear in Store Search results. */
  appearInStoreSearchResults: Scalars['Boolean']['output'];
  /** Flag indicating if this store is archived. */
  archived: Scalars['Boolean']['output'];
  deliveryEstimate: DeliveryEstimateResponse;
  deliveryProvider?: Maybe<StoreDeliveryProvider>;
  deliveryProviders?: Maybe<Array<StoreDeliveryProvider>>;
  /** The delivery zones of this store. These zones can overlap, both within this store and with other stores. */
  deliveryZones: Array<DeliveryZone>;
  /** The donation beneficiaries associated with a store. There may be any number beneficiaries accepting donations at a time. */
  donationBeneficiaries: StoreDonationBeneficiaryConnection;
  /** The franchise identifier of this store */
  franchiseCode?: Maybe<Scalars['String']['output']>;
  /** The number of days that can be ordered in the future. Note a value of 0 indicates you can only place a future order in that same day. */
  futureOrderDays?: Maybe<Scalars['NonNegativeInt']['output']>;
  id: Scalars['ID']['output'];
  /** Returns the active menu for the requested channel. */
  menuByChannel?: Maybe<Menu>;
  /**
   * A list of all menus that have been uploaded to the channels of this store, including historical menus.
   * @deprecated Fetching multiple menus is inefficient and no longer a recommended practice.
   */
  menus: MenuConnection;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The customer-facing display name of the store. */
  name: Scalars['String']['output'];
  /** The occasions that a store offers. */
  occasions: Array<StoreOccasion>;
  /** The store-level settings for a specific payment processor for the store */
  paymentProcessor: StorePaymentProcessorSettings;
  /** The list of payment processor assignments for a store */
  paymentProcessorAssignments: Array<StorePaymentProcessorAssignment>;
  /** The store-level settings by payment processor for the store */
  paymentProcessors: Array<StorePaymentProcessorSettings>;
  /** The time this store considers a new business day begins. */
  startOfDay: Scalars['TimeWithoutZone']['output'];
  /**
   * The brand-provided, stable identifier for the store. Must be unique to the organization.
   * This is akin to originId elsewhere in the schema, but is called storeNumber for historical reasons.
   */
  storeNumber: Scalars['ExternalID']['output'];
  /** The timezone this store is located in. */
  timezone: Scalars['Timezone']['output'];
  /**
   * Flag auto-populated when delivery zones are assigned to the store.
   * Used to indicate when the delivery occasion relies on delivery zones for localization.
   */
  usesDeliveryZones: Scalars['Boolean']['output'];
};


/** Represents a store that contains devices and configurations. */
export type StoreAllDeliveryProviderEstimatesArgs = {
  deliveryAddress: DeliveryAddressInput;
  dropoffAt?: InputMaybe<Scalars['DateTime']['input']>;
  orderSubtotal?: InputMaybe<MoneyInput>;
  pickupAt?: InputMaybe<Scalars['DateTime']['input']>;
};


/** Represents a store that contains devices and configurations. */
export type StoreDeliveryEstimateArgs = {
  deliveryAddress: DeliveryAddressInput;
  dropoffAt?: InputMaybe<Scalars['DateTime']['input']>;
  orderSubtotal?: InputMaybe<MoneyInput>;
  pickupAt?: InputMaybe<Scalars['DateTime']['input']>;
  provider: DeliveryProvider;
};


/** Represents a store that contains devices and configurations. */
export type StoreDeliveryProviderArgs = {
  provider: DeliveryProvider;
};


/** Represents a store that contains devices and configurations. */
export type StoreDonationBeneficiariesArgs = {
  acceptingDonations?: InputMaybe<Scalars['Boolean']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  internalName?: InputMaybe<Scalars['String']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  orderBy?: InputMaybe<StoreDonationBeneficiaryOrderByInput>;
};


/** Represents a store that contains devices and configurations. */
export type StoreMenuByChannelArgs = {
  channel: SalesChannel;
};


/** Represents a store that contains devices and configurations. */
export type StoreMenusArgs = {
  active?: InputMaybe<Scalars['Boolean']['input']>;
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  channel?: InputMaybe<SalesChannel>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
};


/** Represents a store that contains devices and configurations. */
export type StoreMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** Represents a store that contains devices and configurations. */
export type StoreMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** Represents a store that contains devices and configurations. */
export type StorePaymentProcessorArgs = {
  processor: PaymentProcessor;
};

/** An address represents a series of information to a location. */
export type StoreAddress = Address & {
  __typename?: 'StoreAddress';
  /** The first line of the address. Typically the street address or PO Box number. */
  address1: Scalars['String']['output'];
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: Maybe<Scalars['String']['output']>;
  /** The name of the city, district, village, or town. */
  city: Scalars['String']['output'];
  /** The two-letter country of the address. */
  countryCode: CountryCode;
  /** A reference point to assist in pinpointing the store’s location. */
  landmark?: Maybe<Scalars['NonEmptyString']['output']>;
  /** Primary contact number for the store. */
  phone: Scalars['PhoneNumber']['output'];
  /** The coordinates pinpointing to this location. */
  position: GeoJsonPoint;
  /** The zip or postal code of the address. */
  postalCode: Scalars['PostalCode']['output'];
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state: Scalars['String']['output'];
};

/** An address represents a series of information to a location. */
export type StoreAddressInput = {
  /** The first line of the address. Typically the street address or PO Box number. */
  address1: Scalars['String']['input'];
  /** The second line of the address. Typically the number of the apartment, suite, or unit. */
  address2?: InputMaybe<Scalars['String']['input']>;
  /** The name of the city, district, village, or town. */
  city: Scalars['String']['input'];
  /** The two-letter country of the address. */
  countryCode: CountryCode;
  /** A reference point to assist in pinpointing the store’s location. */
  landmark?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** All of the store's numbers formatted using E.164 standard. For example, _+16135551111_. */
  phone: Scalars['PhoneNumber']['input'];
  /** The coordinates pinpointing to this location. */
  position: GeoJsonPointInput;
  /** The zip or postal code of the address. */
  postalCode: Scalars['PostalCode']['input'];
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state: Scalars['String']['input'];
};

/** Adyen Processor store-level payment processor settings */
export type StoreAdyenSettings = StorePaymentProcessorSettings & {
  __typename?: 'StoreAdyenSettings';
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/**
 * The acceptingDonations flag on storeDonationBeneficiary is set to FALSE.
 * Prompt Customer to change beneficiary or set donation value to 0.
 */
export type StoreBeneficiaryNotAcceptingDonations = OrderabilityConflict & {
  __typename?: 'StoreBeneficiaryNotAcceptingDonations';
  message: Scalars['String']['output'];
  storeDonationBeneficiary: StoreDonationBeneficiary;
};

export type StoreCloseDeadline = PickupDeadline & {
  __typename?: 'StoreCloseDeadline';
  time: Scalars['DateTime']['output'];
};

/** The connection type for Store. */
export type StoreConnection = {
  __typename?: 'StoreConnection';
  /** A list of edges. */
  edges: Array<StoreEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
  /** The total count of all edges. */
  totalCount: Scalars['Int']['output'];
};

/** Cybersource Processor store-level payment processor settings */
export type StoreCybersourceSettings = StorePaymentProcessorSettings & {
  __typename?: 'StoreCybersourceSettings';
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** Store level settings for acceptable bank card types */
  allowedCardTypes: Array<BankCardType>;
  /** Mandatory merchant ID for the store */
  merchantId: Scalars['String']['output'];
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/** Store configurations for a deliveryProvider. */
export type StoreDeliveryProvider = {
  __typename?: 'StoreDeliveryProvider';
  deliveryProvider: DeliveryProvider;
  enabled: Scalars['Boolean']['output'];
};

export type StoreDeliveryProviderEstimate = {
  __typename?: 'StoreDeliveryProviderEstimate';
  deliveryEstimate: DeliveryEstimateResponse;
  storeDeliveryProvider: StoreDeliveryProvider;
};

export type StoreDeliveryZoneFeeInput = {
  amount: MoneyInput;
  name: Scalars['String']['input'];
  type: FeeType;
};

/** A type to represent a store donation beneficiary. */
export type StoreDonationBeneficiary = {
  __typename?: 'StoreDonationBeneficiary';
  /** Flag indicating if this beneficiary is accepting donations at the store level. If the beneficiary is disabled at a global level, this flag should be ignored. */
  acceptingDonations: Scalars['Boolean']['output'];
  /** The donation beneficiary associated with the store. */
  donationBeneficiary: DonationBeneficiary;
  /** The store this donation beneficiary belongs to. */
  store: Store;
};

/** The connection type for a store donation beneficiary. */
export type StoreDonationBeneficiaryConnection = {
  __typename?: 'StoreDonationBeneficiaryConnection';
  /** A list of edges. */
  edges: Array<StoreDonationBeneficiaryEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type StoreDonationBeneficiaryEdge = {
  __typename?: 'StoreDonationBeneficiaryEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<StoreDonationBeneficiary>;
};

/** Options for ordering donation beneficies by. */
export type StoreDonationBeneficiaryOrderByInput = {
  /** Orders the donation beneficiaries by internalName. */
  internalName?: InputMaybe<Sort>;
};

/** An edge in a connection. */
export type StoreEdge = {
  __typename?: 'StoreEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<Store>;
};

/** Store-level Evertec payment processor settings */
export type StoreEvertecSettings = StorePaymentProcessorSettings & {
  __typename?: 'StoreEvertecSettings';
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/** Store-level Fiserv payment processor settings */
export type StoreFiservSettings = StorePaymentProcessorSettings & {
  __typename?: 'StoreFiservSettings';
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** Store level settings for acceptable bank card types */
  allowedCardTypes: Array<BankCardType>;
  /** Store number sent to Fiserv on payment transactions */
  fiservStoreId?: Maybe<Scalars['ExternalID']['output']>;
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/** Store-level KNET payment processor settings */
export type StoreKnetSettings = StorePaymentProcessorSettings & {
  __typename?: 'StoreKNETSettings';
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/** Niubiz Processor store-level payment processor settings */
export type StoreNiubizSettings = StorePaymentProcessorSettings & {
  __typename?: 'StoreNiubizSettings';
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/**
 * Store acceptingOnlineOrders flag is FALSE.
 * Prompt Customer to Relocalize to New STORE.
 */
export type StoreNotAcceptingOnlineOrders = OrderabilityConflict & {
  __typename?: 'StoreNotAcceptingOnlineOrders';
  message: Scalars['String']['output'];
  store: Store;
};

/** StoreNotAcceptingOnlineOrdersError indicating the store is not accepting online orders */
export type StoreNotAcceptingOnlineOrdersError = Error & {
  __typename?: 'StoreNotAcceptingOnlineOrdersError';
  /** Message for StoreNotAcceptingOnlineOrdersError */
  message: Scalars['String']['output'];
  /** Store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/**
 * Store does not exist. Since this would block localization, this represents a store update has occurred.
 * Prompt Customer to Relocalize to New STORE.
 */
export type StoreNotFoundConflict = OrderabilityConflict & {
  __typename?: 'StoreNotFoundConflict';
  message: Scalars['String']['output'];
  storeNumber?: Maybe<Scalars['String']['output']>;
};

/** Store Not Found Error type */
export type StoreNotFoundError = Error & {
  __typename?: 'StoreNotFoundError';
  /** A message describing the error. */
  message: Scalars['String']['output'];
  /** The store number that was not found. */
  storeNumber: Scalars['ExternalID']['output'];
};

/** A store occasion represents the method in which a customer's order will be fulfilled. */
export type StoreOccasion = {
  __typename?: 'StoreOccasion';
  /** Tip is or is not allowed for this occasion */
  allowTip: Scalars['Boolean']['output'];
  /** Indicates whether the minimum cost of the order should include the discount. */
  checkOrderMinimumAfterPromotions: Scalars['Boolean']['output'];
  /** The available handoff modes. */
  handoffModes: Array<StoreOccasionHandoffMode>;
  /** The store's hours for this occasion. */
  hours: Array<StoreOccasionTimeFrame>;
  /** Flag for whether this occasion is enabled on the store. */
  isEnabled: Scalars['Boolean']['output'];
  /**
   * The localization type used for this occasion at this store.
   * @deprecated Use delivery zones instead, please refer to Store schema.
   */
  localizationMethod: OccasionLocalizationMethod;
  /** The maximum number of days needed for a Catering Occasion. */
  maxFutureOrderDays?: Maybe<Scalars['PositiveInt']['output']>;
  /** The maximum order amount allowed for this occasion. */
  maxOrderAmount?: Maybe<Money>;
  /** The max tip allowed for this occasion */
  maxTip?: Maybe<TipRestriction>;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The minimum number of days needed for a Catering Occasion. */
  minFutureOrderDays?: Maybe<Scalars['PositiveInt']['output']>;
  /** The minimum order amount allowed for this occasion. */
  minOrderAmount?: Maybe<Money>;
  /** The identifier of the occasion. */
  occasion: DiningOccasion;
  /** The payment methods this store offers. */
  paymentTypes: Array<StorePaymentMethodType>;
  /** Number of minutes it will take for an order to be fulfilled. */
  serviceTime: Scalars['NonNegativeInt']['output'];
  /** The store that this menu belongs to. */
  store: Store;
};


/** A store occasion represents the method in which a customer's order will be fulfilled. */
export type StoreOccasionMaxOrderAmountArgs = {
  referenceTime?: InputMaybe<Scalars['DateTime']['input']>;
};


/** A store occasion represents the method in which a customer's order will be fulfilled. */
export type StoreOccasionMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A store occasion represents the method in which a customer's order will be fulfilled. */
export type StoreOccasionMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};


/** A store occasion represents the method in which a customer's order will be fulfilled. */
export type StoreOccasionMinOrderAmountArgs = {
  referenceTime?: InputMaybe<Scalars['DateTime']['input']>;
};

/** Pick-up method for a store and its activation status. */
export type StoreOccasionHandoffMode = {
  __typename?: 'StoreOccasionHandoffMode';
  /** Activation status */
  active: Scalars['Boolean']['output'];
  /** The pick-up method for a store. */
  mode: HandoffMode;
};

/** The store's operational hours. */
export type StoreOccasionTimeFrame = {
  __typename?: 'StoreOccasionTimeFrame';
  /** The maximum order amount allowed for this occasion. */
  maxOrderAmount?: Maybe<Money>;
  /** The minimum order amount allowed for this occasion. */
  minOrderAmount?: Maybe<Money>;
  /** Number of minutes before the end of this timeframe that orders can no longer be placed. */
  offsetClose: Scalars['Int']['output'];
  /** Number of minutes after the start of this timeframe that orders can be placed. */
  offsetOpen: Scalars['Int']['output'];
  /** Store's operational time frame. */
  timeFrame: TimeFrame;
};

/** An input to order stores by. */
export type StoreOrderByInput = {
  /** Order by the store franchise code. */
  franchiseCode?: InputMaybe<Sort>;
  /** Order by the store name. */
  name?: InputMaybe<Sort>;
  /** Order by the store number. */
  storeNumber?: InputMaybe<Sort>;
};

/** The configuration for an available payment method at a store. */
export type StorePaymentMethodType = {
  __typename?: 'StorePaymentMethodType';
  /** The maximum amount that can be applied to the payment method. */
  maxOrderAmount?: Maybe<Money>;
  /** The minimum amount that can be applied to the payment method. */
  minOrderAmount?: Maybe<Money>;
  /** The display name for this payment method. */
  name: Scalars['String']['output'];
  /** The type of payment method. */
  type: OrderPaymentMethodType;
};

/** Store-level payment processor assignments */
export type StorePaymentProcessorAssignment = {
  __typename?: 'StorePaymentProcessorAssignment';
  /** Active/Inactive flag for the payment processor */
  active: Scalars['Boolean']['output'];
  /** Indicates whether the assignment is the org default or overridden at the store level */
  isGlobal: Scalars['Boolean']['output'];
  /** Defines an operation to apply to an org payment processor */
  operation: PaymentOperationType;
  /** Defines an operation to apply to an org payment processor */
  paymentMethodType: PaymentMethodType;
  /** Payment processor to set operations for org. */
  processor: PaymentProcessor;
  /** The store number */
  storeNumber?: Maybe<Scalars['ExternalID']['output']>;
};

/** The basic setting for a store-level payment processor config. Inactive stores cannot transact in payments */
export type StorePaymentProcessorSettings = {
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

export type StoreSearchResult = {
  __typename?: 'StoreSearchResult';
  /** Indicates the distance between the store and the given point. */
  distance: Distance;
  store: Store;
};

/** The connection type for StoreSearchResult. */
export type StoreSearchResultConnection = {
  __typename?: 'StoreSearchResultConnection';
  /** A list of edges. */
  edges: Array<StoreSearchResultEdge>;
  /** Information to aid in pagination. */
  pageInfo: PageInfo;
};

/** An edge in a connection. */
export type StoreSearchResultEdge = {
  __typename?: 'StoreSearchResultEdge';
  /** A cursor for use in pagination. */
  cursor: Scalars['String']['output'];
  /** The item at the end of the edge. */
  node?: Maybe<StoreSearchResult>;
};

/** Store-level Verifone payment processor settings */
export type StoreVerifoneSettings = StorePaymentProcessorSettings & {
  __typename?: 'StoreVerifoneSettings';
  /** Active/Inactive flag for the store */
  active: Scalars['Boolean']['output'];
  /** Client ID sent to Verifone on payment transactions */
  clientId?: Maybe<Scalars['ExternalID']['output']>;
  /** Serial number sent to Verifone on payment transactions */
  serialNum?: Maybe<Scalars['String']['output']>;
  /** The store number */
  storeNumber: Scalars['ExternalID']['output'];
};

/** A subsubcategory defined at a menu. */
export type SubSubcategory = {
  __typename?: 'SubSubcategory';
  /** Brand-provided keywords used to denote this category as part of some classification of categories. */
  brandTags: Array<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the category. Must be unique to the menu. */
  categoryCode: Scalars['ExternalID']['output'];
  /** The customer-facing description of the category. */
  description?: Maybe<Scalars['String']['output']>;
  /** All images associated with the category. */
  images: Array<Image>;
  /** The list of items within the category. */
  items: CategoryItemConnection;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The customer-facing display name of the category. */
  name?: Maybe<Scalars['String']['output']>;
  /** The primary image of the category. */
  primaryImage?: Maybe<Image>;
  /** The visibility schedule for the category. */
  visibility: ItemVisibility;
};


/** A subsubcategory defined at a menu. */
export type SubSubcategoryItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** A subsubcategory defined at a menu. */
export type SubSubcategoryMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A subsubcategory defined at a menu. */
export type SubSubcategoryMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** A subcategory defined at a menu. */
export type Subcategory = {
  __typename?: 'Subcategory';
  /** Brand-provided keywords used to denote this category as part of some classification of categories. */
  brandTags: Array<Scalars['String']['output']>;
  /** The brand-provided, stable identifier for the category. Must be unique to the menu. */
  categoryCode: Scalars['ExternalID']['output'];
  /** The customer-facing description of the category. */
  description?: Maybe<Scalars['String']['output']>;
  /** All images associated with the category. */
  images: Array<Image>;
  /** The list of items within the category. */
  items: CategoryItemConnection;
  /** The metafield associated with the resource. */
  metafield?: Maybe<Metafield>;
  /** A paginated list of metafields associated with the resource. */
  metafields: MetafieldConnection;
  /** The customer-facing display name of the category. */
  name?: Maybe<Scalars['String']['output']>;
  /** The primary image of the category. */
  primaryImage?: Maybe<Image>;
  /** The subcategories of the category. */
  subcategories: Array<SubSubcategory>;
  /** The visibility schedule for the category. */
  visibility: ItemVisibility;
};


/** A subcategory defined at a menu. */
export type SubcategoryItemsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
};


/** A subcategory defined at a menu. */
export type SubcategoryMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/** A subcategory defined at a menu. */
export type SubcategoryMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['Int']['input']>;
  last?: InputMaybe<Scalars['Int']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SubmissionError = LoyaltyAuthorizationError | OrderPaymentAuthorizationDeclineError | OrderSubmissionError | PaymentProcessorError | UnorderableCart;

export type SubmitLoyaltyReferralInput = {
  email: Scalars['EmailAddress']['input'];
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
};

export type SubmitLoyaltyReferralResponse = LoyaltyProfileNotFoundError | SubmitLoyaltyReferralSuccess;

export type SubmitLoyaltyReferralSuccess = {
  __typename?: 'SubmitLoyaltyReferralSuccess';
  message: Scalars['String']['output'];
};

/** Submit Input to place an order */
export type SubmitOrderInput = {
  /** Order agreements */
  agreements: OrderAgreementsInput;
  /** The SalesChannel selected when submitting an order */
  channel?: SalesChannel;
  /** idempotencyKey to handle duplicate order submissions, when data is not provided, a value is created based on cartId, customerID and orgID */
  idempotencyKey?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** Order metafields */
  metafields?: Array<MetafieldInput>;
  /** Order paymentMethods */
  paymentMethods?: InputMaybe<Array<OrderPaymentMethodInput>>;
};

/** The UnorderableCartSubmitted type is deprecated. Use UnorderableCart */
export type SubmitOrderResponse = CurrencyNotSupportedError | DuplicateOrderSubmissionError | OrderPaymentDoesNotMatchError | OrderPaymentNotSupportedError | OrderSubmissionError | OrderSubmissionInProcess | PaymentAboveMaximumOrderAmountError | PaymentBelowMinimumOrderAmountError | PaymentMethodRequiredError | SplitPaymentNotAllowedError | StoreNotAcceptingOnlineOrdersError | UnorderableCart | UnorderableCartSubmitted;

/**
 * An error that occurs when a promotion cannot be applied due to a non-discountable subtotal.
 * This may happen when the cart's subtotal does not meet the required conditions for discounting.
 */
export type SubtotalNotDiscountable = PromotionNotAppliedReason & {
  __typename?: 'SubtotalNotDiscountable';
  /** Message provides SubtotalNotDiscountable details. */
  message: Scalars['String']['output'];
};

/** A requirement that requires a minimum order subtotal. */
export type SubtotalRequirement = {
  __typename?: 'SubtotalRequirement';
  /**
   * The compareWithOriginalSubtotal configuration indicates whether the promotion's subtotal requirement will be validated against the original subtotal or the one calculated after effects.
   * If false, the subtotal requirement is validated after promotion's effects are applied.
   * If true, the subtotal requirement is validated against the original subtotal before promotion's effects are applied.
   */
  compareWithOriginalSubtotal: Scalars['Boolean']['output'];
  /** Bundles that should not be included in the subtotal requirement calculation. */
  excludedBundles: Array<ExcludedBundleSubtotal>;
  /** Items that should not be included in the subtotal requirement calculation. */
  excludedItems: Array<ExcludedItemSubtotal>;
  /** The minimum order subtotal. */
  minimumSubtotal: Money;
};

/**
 * Promotion is not satisfied due to not meeting the minimum subtotal for the promotion.
 * Prompt customer to add items to or remove the promotion from the cart.
 */
export type SubtotalRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'SubtotalRequirementNotMet';
  message: Scalars['String']['output'];
  minimumSubtotal: Money;
  subtotalDifference: Scalars['PositiveInt']['output'];
};

export type SurrenderCartInput = {
  /** The sales channel that the current cart belongs to. */
  channel?: InputMaybe<SalesChannel>;
};

export type SurrenderCartResponse = SurrenderCartSuccess;

export type SurrenderCartSuccess = {
  __typename?: 'SurrenderCartSuccess';
  /** The id needed to be able to claim the cart for a different customer */
  claimId: Scalars['UUID']['output'];
};

/** A surrendered cart with the requested claimId was not found. */
export type SurrenderedCartNotFoundError = Error & {
  __typename?: 'SurrenderedCartNotFoundError';
  message: Scalars['String']['output'];
};

export type TargetGiftCardAccount = {
  /** Gift card number. Required when not using paymentMethodId */
  cardNumber?: InputMaybe<Scalars['String']['input']>;
  /** Saved payment method identifier */
  paymentMethodId?: InputMaybe<Scalars['String']['input']>;
  /** Gift card security code */
  securityCode?: InputMaybe<Scalars['String']['input']>;
};

/** A TaxRuleLogicEvaluationError was returned from CalculateCartTax  */
export type TaxNotApplied = CartWarning & {
  __typename?: 'TaxNotApplied';
  /** The error message coming from the Tax DGS */
  message: Scalars['String']['output'];
  reason: TaxNotAppliedReason;
};

/** Reason why taxes were not applied to the cart   */
export enum TaxNotAppliedReason {
  TaxRuleLogicEvaluationError = 'TAX_RULE_LOGIC_EVALUATION_ERROR'
}

/** Tax Rounding Mode */
export enum TaxRoundingMode {
  /** Rounded to closes integer */
  Closest = 'CLOSEST',
  /** Rounded down or floor */
  Down = 'DOWN',
  /** Rounded up or ceil */
  Up = 'UP'
}

/** Tax Types */
export enum TaxType {
  /** Tax Fee */
  Fee = 'FEE',
  /** Tax Item */
  Item = 'ITEM'
}

/** The price for a bundle for a specific occasion and time frame. */
export type TimeBasedBundlePrice = {
  __typename?: 'TimeBasedBundlePrice';
  /** The price to apply for the occasion and time frame. */
  bundlePrice: Money;
  /** The daypart for which the time-based prices are applicable. */
  daypart: Daypart;
  /**
   * The schedule of the daypart.
   * @deprecated Use TimeBasedBundlePrice.daypart instead.
   */
  schedule: Array<OccasionTimeFrame>;
};

/** Time-based pricing for a bundle. */
export type TimeBasedBundlePricing = {
  __typename?: 'TimeBasedBundlePricing';
  /** The time-based prices for the bundle. If the occasion & time-frame is not covered by any of the schedules, the 'Bundle.price' property should be used in fallback. */
  timeBasedPrices: Array<TimeBasedBundlePrice>;
};

/** The price for a variant for a specific occasion and time frame. */
export type TimeBasedProductVariantPrice = {
  __typename?: 'TimeBasedProductVariantPrice';
  /** The daypart for which the time-based prices are applicable. */
  daypart: Daypart;
  /** The variant price for the occasion and time frame. */
  price: Money;
  /**
   * The schedule of the daypart.
   * @deprecated Use TimeBasedProductVariantPrice.daypart instead.
   */
  schedule: Array<OccasionTimeFrame>;
};

/** The pricing more for a product with time-based variant pricing. */
export type TimeBasedProductVariantPricing = {
  __typename?: 'TimeBasedProductVariantPricing';
  /** The time-based prices for the variant. If the occasion & time-frame is not covered by any of the schedules, the 'ProductVariant.price' property should be used in fallback. */
  timeBasedPrices: Array<TimeBasedProductVariantPrice>;
};

/** Time Frame */
export type TimeFrame = {
  __typename?: 'TimeFrame';
  /** A flag to indicate this Time Frame represents closed hours. */
  blackout: Scalars['Boolean']['output'];
  /** Days this Time Frame is in effect. */
  days: Array<Scalars['DayOfWeek']['output']>;
  /** The length of the Time Frame. */
  duration: Scalars['TimeWithoutZone']['output'];
  /** The date this TimeFrame ends effect. A null indicates in effect into future. */
  endDate?: Maybe<Scalars['Date']['output']>;
  /** The time of day the Time Frame starts. */
  intervalStartTime: Scalars['TimeWithoutZone']['output'];
  /** The date this TimeFrame take effect. A null indicates in effect into past. */
  startDate?: Maybe<Scalars['Date']['output']>;
  /** A value used to determine precedence between intersecting Time Frames . */
  weight: Scalars['Int']['output'];
};

/** A requirement that defines the time frame in which a promotion is valid. */
export type TimeFrameRequirement = {
  __typename?: 'TimeFrameRequirement';
  /** A list of valid time frames. */
  timeFrames: Array<TimeFrame>;
  /** The flag option indicating whether to use universal time (UTC) or not. */
  useUTC: Scalars['Boolean']['output'];
  /** The list of times to validate the promotion's timeframes against (i.e. current time, requested order fulfillment time, or both). */
  validateTimeframesAgainst: Array<PromotionValidationTime>;
};

/**
 * Promotion is not satisfied due to not meeting the timeframe requirement of the promo.
 * Prompt customer to switch requestedTime or remove the promotion from the cart.
 */
export type TimeFrameRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'TimeFrameRequirementNotMet';
  message: Scalars['String']['output'];
};

/** Defines the rules and limitations applied to tips. */
export type TipRestriction = {
  __typename?: 'TipRestriction';
  /** Fixed Tip amount. */
  amount?: Maybe<Money>;
  /** Whether the tip should be calculated after promotions. */
  checkTipAfterPromotions: Scalars['Boolean']['output'];
  /** Tip as a percentage of the total. */
  percent?: Maybe<Scalars['PositiveFloat']['output']>;
};

export enum TypeEnum {
  Point = 'Point'
}

/** An unknown error was returned from the Promotions Engine */
export type UnknownPromotionError = Error & {
  __typename?: 'UnknownPromotionError';
  code: Scalars['String']['output'];
  message: Scalars['String']['output'];
};

/** DEPRECATED. Use UnrecognizedPromotionReason instead. An unknown error was returned from the Promotions Engine. */
export type UnknownPromotionErrorConflict = OrderabilityConflict & {
  __typename?: 'UnknownPromotionErrorConflict';
  /**
   * The __typename of the promotion error
   * @deprecated UnknownPromotionErrorConflict type DEPRECATED, please use UnrecognizedPromotionReason
   */
  message: Scalars['String']['output'];
};

/**
 * "
 *   A Cart on which an Order is not allowed to be placed.  Inspect the orderability conflicts array to determine
 *   what issues need to be corrected.
 */
export type UnorderableCart = Cart & {
  __typename?: 'UnorderableCart';
  /** Loyalty details that have been applied to the cart */
  appliedLoyalty: CartAppliedLoyalty;
  /**
   * DEPRECATED: Use in the future Cart.promotions instead.
   * Effects that ended up in the cart after applying promotions,
   * are not promotions themselves and do not contain any data
   * (an array of required items as Cart.promotions does)
   * about required items.
   * @deprecated Use Cart.promotions Instead
   */
  appliedPromotions: Array<CartAppliedPromotion>;
  /** Non-product expenses incurred on the cart */
  belowLineItems: CartBelowLineItems;
  /** The ID of the cart */
  cartId: Scalars['UUID']['output'];
  /** The sales channel for the cart */
  channel: SalesChannel;
  /** The Time the cart was created */
  createdAt: Scalars['DateTime']['output'];
  /** Delivery Provider */
  deliveryProvider?: Maybe<DeliveryProvider>;
  /** The pick up time estimated by delivery provider. */
  estimatedDeliveryPickupTime?: Maybe<Scalars['DateTime']['output']>;
  /** The time the customer is expected to receive the order */
  estimatedPromisedTime: Scalars['DateTime']['output'];
  /** Represents the method by which the order should be handed over; the specific type varies based on the handmode enum value specified in the input */
  handoffMode?: Maybe<CartHandoffMode>;
  /**
   * BETA: Integration with the new Recommendations Service is WIP.
   *
   * Recommendation Data being returned by the Customer Intelligence Engine
   */
  itemRecommendations: CartItemRecommendations;
  /** The latest time the cart can be picked up from the store */
  latestPickup?: Maybe<PickupDeadline>;
  /** The items in the cart */
  lineItems: Array<CartLineItem>;
  /** Fetch a metafield in the cart */
  metafield?: Maybe<Metafield>;
  /** Search for multiple Metafields in the cart */
  metafields: MetafieldConnection;
  /** The occasion the cart is localized to */
  occasion?: Maybe<StoreOccasion>;
  /** Conflicts that prevent the ordering */
  orderabilityConflicts: Array<OrderabilityConflict>;
  /** Pricing overrides applied to the cart */
  overrides: Array<CartOverride>;
  /** The customer account that the cart belongs to */
  owner: Customer;
  /** Payments that have been added to the cart */
  paymentMethods: Array<CartPaymentMethod>;
  /** Previous order ID */
  previousOrderId?: Maybe<Scalars['UUID']['output']>;
  /**
   * Instances of a Promotions that have been applied to the cart.
   * If a promotion is applied more than once to the cart, there will be
   * multiple entries, with a unique cartPromotionId.
   */
  promotions: Array<CartPromotion>;
  /** Contact details of the person receiving the order */
  recipient?: Maybe<CartOrderRecipient>;
  /**
   * DEPRECATED: Use Cart.itemRecommendations.mode instead
   * BETA: The new Recommendations Service is WIP.  This field will return null until the service has been deployed to the environment & tested
   *
   * The mode by which recommendations should be made to the client when using the Yum Recommendations Service.  To train the ML model, key off this enum to determine if/how recommendations should be presented to the client.
   *
   * PERSONALIZED: UI should display items from the recommendedItems array
   * DEFAULT: UI should display static recommendations from CMS
   * DISABLED: UI should not display any recommendations
   *
   * If this mode is null, this signifies that the recommendations service is not returning data.
   * @deprecated Use Cart.itemRecommendations.mode instead
   */
  recommendationMode?: Maybe<CartRecommendationMode>;
  /**
   * DEPRECATED: Use Cart.itemRecommendations.items instead
   * BETA: The new Recommendations Service is WIP.  This field will return empty until the service has been deployed to the environment & tested
   *
   * Products/Bundles that have been recommended based on lineItems in cart
   * @deprecated Use Cart.itemRecommendations.items instead
   */
  recommendedItems: Array<RecommendedCartItem>;
  /** The time the customer requested to receive their food. */
  requestedTime?: Maybe<Scalars['DateTime']['output']>;
  /** The store the cart is localized to */
  store?: Maybe<Store>;
  /** How much the customer owes for this order */
  total: Money;
  /** The time the cart was last updated */
  updatedAt: Scalars['DateTime']['output'];
  /**
   * Notifications that might required the customer's attention
   * See Guide for more details: https://yumkb.yumconnect.dev/docs/Guides/Commerce/Cart/Warnings
   */
  warnings: Array<CartWarning>;
};


/**
 * "
 *   A Cart on which an Order is not allowed to be placed.  Inspect the orderability conflicts array to determine
 *   what issues need to be corrected.
 */
export type UnorderableCartItemRecommendationsArgs = {
  recommendationModelId?: InputMaybe<Scalars['ID']['input']>;
};


/**
 * "
 *   A Cart on which an Order is not allowed to be placed.  Inspect the orderability conflicts array to determine
 *   what issues need to be corrected.
 */
export type UnorderableCartMetafieldArgs = {
  key: Scalars['String']['input'];
  namespace: Scalars['String']['input'];
};


/**
 * "
 *   A Cart on which an Order is not allowed to be placed.  Inspect the orderability conflicts array to determine
 *   what issues need to be corrected.
 */
export type UnorderableCartMetafieldsArgs = {
  after?: InputMaybe<Scalars['String']['input']>;
  before?: InputMaybe<Scalars['String']['input']>;
  first?: InputMaybe<Scalars['PositiveInt']['input']>;
  last?: InputMaybe<Scalars['PositiveInt']['input']>;
  namespace?: InputMaybe<Scalars['String']['input']>;
  reverse?: InputMaybe<Scalars['Boolean']['input']>;
};

/** The UnorderableCartSubmitted type is no longer returned */
export type UnorderableCartSubmitted = Error & {
  __typename?: 'UnorderableCartSubmitted';
  /**
   * The ID of the cart.
   * @deprecated use UnorderableCart
   */
  cartId?: Maybe<Scalars['UUID']['output']>;
  /**
   * The error message.
   * @deprecated use UnorderableCart
   */
  message: Scalars['String']['output'];
  /**
   * Describe the event of the order.
   * @deprecated use UnorderableCart
   */
  occasion?: Maybe<DiningOccasion>;
  /**
   * The store's brand-specified ID.
   * @deprecated use UnorderableCart
   */
  storeNumber?: Maybe<Scalars['String']['output']>;
};

/**
 * Promotion Service is returning an error or requirement that Cart does not yet support.  This should only
 * occur during development phase, as new errors/requirements are introduced.  If you encounter this
 * type, please contact Yum Cart Team for more information on timelines of in-progress features.
 */
export type UnrecognizedPromotionReason = PromotionNotAppliedReason & {
  __typename?: 'UnrecognizedPromotionReason';
  message: Scalars['String']['output'];
  promotionErrorType: Scalars['String']['output'];
};

/** A specific type of activity that is not supported by the LoyaltyDGS */
export type UnsupportedLoyaltyActivity = LoyaltyActivity & {
  __typename?: 'UnsupportedLoyaltyActivity';
  createdAt: Scalars['DateTime']['output'];
  description?: Maybe<Scalars['String']['output']>;
  loyaltyActivityId: Scalars['String']['output'];
  title?: Maybe<Scalars['String']['output']>;
  type: LoyaltyActivityType;
};

/** Provide awareness for an activity the user can complete. Default loyalty challenge state until extra parameters are added */
export type UnsupportedLoyaltyChallenge = LoyaltyChallenge & {
  __typename?: 'UnsupportedLoyaltyChallenge';
  categories: Array<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  details?: Maybe<Scalars['String']['output']>;
  endTime?: Maybe<Scalars['DateTime']['output']>;
  imageUrl?: Maybe<Scalars['URL']['output']>;
  isActive: Scalars['Boolean']['output'];
  loyaltyChallengeId: Scalars['ExternalID']['output'];
  metadata?: Maybe<Scalars['String']['output']>;
  outcomes: Array<LoyaltyChallengeOutcome>;
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  salesChannels: Array<SalesChannel>;
  startTime?: Maybe<Scalars['DateTime']['output']>;
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/** Outcome not supported by LoyatyDGS */
export type UnsupportedLoyaltyChallengeOutcome = {
  __typename?: 'UnsupportedLoyaltyChallengeOutcome';
  /** The offer to be issued to the user on challenge completion */
  message: Scalars['String']['output'];
};

/** When a rewards type is not supported. This means the DataManager mis-configured a reward in the loyalty provider system */
export type UnsupportedLoyaltyReward = LoyaltyReward & {
  __typename?: 'UnsupportedLoyaltyReward';
  /** Brusiness categories associated with this reward (ex: FLASH, FEATURED, etc.) */
  categories: Array<Scalars['String']['output']>;
  /** Description of the reward */
  description?: Maybe<Scalars['String']['output']>;
  /** Extra string field for capturing loyalty-provider-specific details associated with the reward */
  details?: Maybe<Scalars['String']['output']>;
  /** When the reward's redemption period ends */
  endTime?: Maybe<Scalars['DateTime']['output']>;
  /** Full image url of the reward */
  imageUrl?: Maybe<Scalars['URL']['output']>;
  /** Denotes if the customer this is quieried with has enough points to redeem this reward */
  isActive: Scalars['Boolean']['output'];
  /** Unique identifier for the reward */
  loyaltyRewardId: Scalars['ExternalID']['output'];
  /** Extra string field for capturing loyalty-provider-specific metadata associated with the reward */
  metadata?: Maybe<Scalars['String']['output']>;
  /** The type of metrics used to redeem this reward (only POINTS is supported at this time) */
  metricType: LoyaltyMetricType;
  /** The total amount of metrics used to redeem this reward */
  metricValue?: Maybe<Scalars['NonNegativeInt']['output']>;
  /** When the reward was redeemed (if it is no longer active) */
  redeemedTime?: Maybe<Scalars['DateTime']['output']>;
  /** The sales channels that this reward can be redeemed in */
  salesChannels: Array<SalesChannel>;
  /** When the reward's redemption period starts */
  startTime?: Maybe<Scalars['DateTime']['output']>;
  /** Smaller image url of the reward */
  thumbnailUrl?: Maybe<Scalars['URL']['output']>;
  /** Title of the reward */
  title?: Maybe<Scalars['String']['output']>;
};

export type UnsupportedPaymentProcessorOperationError = Error & {
  __typename?: 'UnsupportedPaymentProcessorOperationError';
  /** Error message */
  message: Scalars['String']['output'];
};

export type UnverifiedIdentifierUpdateError = Error & {
  __typename?: 'UnverifiedIdentifierUpdateError';
  fieldNames: Array<Scalars['String']['output']>;
  message: Scalars['String']['output'];
};

export type UpdateCartOrderRecipient = {
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  email?: InputMaybe<Scalars['EmailAddress']['input']>;
  firstName?: InputMaybe<Scalars['String']['input']>;
  lastName?: InputMaybe<Scalars['String']['input']>;
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
};

export type UpdateCartOrderRecipientResponse = UpdateCartOrderRecipientSuccess;

export type UpdateCartOrderRecipientSuccess = {
  __typename?: 'UpdateCartOrderRecipientSuccess';
  cart: Cart;
};

/** Passed in values will upsert existing ones. */
export type UpdateCartPaymentsInput = {
  channel?: SalesChannel;
  paymentMethods: Array<CartPaymentMethodInput>;
};

/** Response object of UpdateCartPayments mutation */
export type UpdateCartPaymentsResponse = CartPaymentMethodExclusiveArgumentsError | CartPaymentMethodRequiresAmountError | CartPaymentMethodTokenError | UpdateCartPaymentsSuccess;

export type UpdateCartPaymentsSuccess = {
  __typename?: 'UpdateCartPaymentsSuccess';
  cart: Cart;
};

export type UpdateCartTipInput = {
  amount: MoneyInput;
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
};

export type UpdateCartTipResponse = UpdateCartTipSuccess;

export type UpdateCartTipSuccess = {
  __typename?: 'UpdateCartTipSuccess';
  cart: Cart;
};

/** Input type for updating an address. Valid payload will be used for update regardless of wether it contains any changed value */
export type UpdateCustomerAddressInput = {
  /** The first line of the address. Typically the street address or PO Box number */
  address1?: InputMaybe<Scalars['String']['input']>;
  /** The second line of the address. Typically the number of the apartment, suite, or unit */
  address2?: InputMaybe<Scalars['String']['input']>;
  /** The Address UUID */
  addressId: Scalars['UUID']['input'];
  /** The name of the city, district, village, or town */
  city?: InputMaybe<Scalars['String']['input']>;
  /** Company */
  company?: InputMaybe<Scalars['String']['input']>;
  /** Whether this is the default address for the customer */
  default?: InputMaybe<Scalars['Boolean']['input']>;
  /** Delivery instructions */
  deliveryInstructions?: InputMaybe<Scalars['String']['input']>;
  /** External delivery zone code */
  externalDeliveryZoneCode?: InputMaybe<Scalars['ExternalID']['input']>;
  /**  Type of location e.g. residential, office etc */
  locationType?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** A label for this address i.e. My House */
  name?: InputMaybe<Scalars['String']['input']>;
  /** Contact phone number associated with the address */
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
  /** The coordinates pinpointing to this location */
  position?: InputMaybe<GeoJsonPointInput>;
  /** The zip or postal code of the address */
  postalCode?: InputMaybe<Scalars['PostalCode']['input']>;
  /** The two-letter code for the region of the address, such as the province, state, or district. */
  state?: InputMaybe<Scalars['String']['input']>;
};

/** Represents result of updateCustomerAddress processing */
export type UpdateCustomerAddressResponse = CustomerAddressNotFoundError | CustomerProfileRequirementError | UpdateCustomerAddressSuccess;

/** Represents successful result of updateCustomerAddress processing */
export type UpdateCustomerAddressSuccess = {
  __typename?: 'UpdateCustomerAddressSuccess';
  /** Address after the update */
  address: CustomerAddress;
};

/** Response when a favorite item is updated without error */
export type UpdateCustomerFavoriteItemSuccess = {
  __typename?: 'UpdateCustomerFavoriteItemSuccess';
  /** The update favorite item */
  favoriteItem: FavoriteItem;
};

/** Response when a favorite order is updated without error */
export type UpdateCustomerFavoriteOrderSuccess = {
  __typename?: 'UpdateCustomerFavoriteOrderSuccess';
  /** The update favorite order */
  favoriteOrder: FavoriteOrder;
};

/** Response when a favorite store is updated without error */
export type UpdateCustomerFavoriteStoreSuccess = {
  __typename?: 'UpdateCustomerFavoriteStoreSuccess';
  /** The update favorite store */
  favoriteStore: FavoriteStore;
};

/** Represents successful result of updateCustomerMarketingPreferences/updateMarketingPreferences processing */
export type UpdateCustomerMarketingPreferencesSuccess = {
  __typename?: 'UpdateCustomerMarketingPreferencesSuccess';
  /** Customer that was updated */
  customer: Customer;
};

/** Input when updating a favorite item (only the name is mutable). Valid payload will be used for update regardless of wether it contains any changed value */
export type UpdateFavoriteItemInput = {
  /** The favorite item's ID */
  favoriteItemId: Scalars['UUID']['input'];
  /** Updated name of the favorite item */
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
};

/** Response when a favorite item is updated */
export type UpdateFavoriteItemResponse = CustomerNotFoundError | FavoriteItemNotFoundError | UpdateCustomerFavoriteItemSuccess;

/** Input when updating a favorite order (only the name is mutable). Valid payload will be used for update regardless of wether it contains any changed value */
export type UpdateFavoriteOrderInput = {
  /** The favorite order's ID */
  favoriteOrderId: Scalars['UUID']['input'];
  /** Updated name of the favorite order */
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** The platform orderId that brand may associate with the favorite order */
  orderId?: InputMaybe<Scalars['UUID']['input']>;
};

/** Response when a favorite order is updated */
export type UpdateFavoriteOrderResponse = CustomerNotFoundError | FavoriteOrderNotFoundError | UpdateCustomerFavoriteOrderSuccess;

/** Input when updating a favorite store (only the name is mutable). Valid payload will be used for update regardless of wether it contains any changed value */
export type UpdateFavoriteStoreInput = {
  /** The favorite store's ID */
  favoriteStoreId: Scalars['UUID']['input'];
  /** Updated name of the favorite store */
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
};

/** Response when a favorite store is updated */
export type UpdateFavoriteStoreResponse = CustomerNotFoundError | FavoriteStoreNotFoundError | UpdateCustomerFavoriteStoreSuccess;

export type UpdateLineItemsInCartInput = {
  bundles?: InputMaybe<Array<ConfiguredBundleUpdate>>;
  /** The sales channel that this cart belongs to. */
  channel?: SalesChannel;
  products?: InputMaybe<Array<ConfiguredProductUpdate>>;
  raiseOnConflict?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Response object of UpdateLineItemsInCart mutation */
export type UpdateLineItemsInCartResponse = CartMutationConflictError | CartNotLocalizedError | InvalidLineItemTypeChangeError | LineItemNotFoundError | NoMenuForStoreError | StoreNotFoundError | UpdateLineItemsInCartSuccess;

export type UpdateLineItemsInCartSuccess = {
  __typename?: 'UpdateLineItemsInCartSuccess';
  cart: Cart;
};

/** Input for updateMarketingPreferences */
export type UpdateMarketingPreferencesInput = {
  /** Whether the customer has opted into email marketing */
  email?: InputMaybe<Scalars['Boolean']['input']>;
  /** Whether the customer has opted into sms marketing */
  sms?: InputMaybe<Scalars['Boolean']['input']>;
};

/** Result of updateMarketingPreferences mutation processing */
export type UpdateMarketingPreferencesResponse = CustomerNotFoundError | MissingPreferencesManagementProviderConfigError | UpdateCustomerMarketingPreferencesSuccess;

export type UpdateMetafieldsInCartInput = {
  channel?: SalesChannel;
  metafields?: InputMaybe<Array<MetafieldInput>>;
};

export type UpdateMetafieldsInCartResponse = UpdateMetafieldsInCartSuccess;

export type UpdateMetafieldsInCartSuccess = {
  __typename?: 'UpdateMetafieldsInCartSuccess';
  cart: Cart;
};

/** A collection of device metadata for a payment session */
export type UpdatePaymentSessionInput = {
  /** The application type or name initiating the session */
  appType?: InputMaybe<Scalars['String']['input']>;
  /** Customer details for fraud detection */
  customer?: InputMaybe<BeginPaymentSessionCustomerInput>;
  /** Device information for fraud detection */
  device?: InputMaybe<PaymentSessionDeviceInput>;
  /** The requested payment methods for a session */
  paymentMethods?: InputMaybe<Array<PaymentMethodAmountInput>>;
  /** Session unique identifier */
  sessionId: Scalars['ID']['input'];
  /** Payment session store number */
  storeNumber?: InputMaybe<Scalars['ExternalID']['input']>;
};

export type UpdatePaymentSessionResponse = PaymentSessionNotFoundError | UpdatePaymentSessionSuccess;

export type UpdatePaymentSessionSuccess = {
  __typename?: 'UpdatePaymentSessionSuccess';
  /** Processor used for the payment session */
  processor: PaymentProcessor;
  /** Payment session customer & device details */
  session?: Maybe<PaymentSession>;
  sessionConfig?: Maybe<Scalars['String']['output']>;
};

/** Input for profile update. Valid payload will be used for update regardless of wether it contains any changed value */
export type UpdateProfileInput = {
  /** Addresses to add */
  addAddresses?: InputMaybe<Array<CustomerAddressInput>>;
  /** Metafileds to add */
  addMetafields?: InputMaybe<Array<MetafieldInput>>;
  /** Date of birth */
  birthday?: InputMaybe<BirthdayInput>;
  /** Email */
  email?: InputMaybe<Scalars['EmailAddress']['input']>;
  /** First name */
  firstName?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** Gender of the customer */
  gender?: InputMaybe<CustomerGender>;
  /** Last name */
  lastName?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** Marital status of the customer */
  maritalStatus?: InputMaybe<CustomerMaritalStatus>;
  /** Phone */
  phone?: InputMaybe<Scalars['PhoneNumber']['input']>;
  /** Addresses to remove */
  removeAddresses?: InputMaybe<Array<AddressReferenceInput>>;
  /** Metafields to remove */
  removeMetafields?: InputMaybe<Array<MetafieldReferenceInput>>;
};

/** Represents response to the updateProfile mutation call */
export type UpdateProfileResponse = CustomerNotFoundError | CustomerProfileRequirementError | DuplicateMetafieldInputError | EmailAlreadyInUseError | InvalidDefaultAddressError | PhoneAlreadyInUseError | UnverifiedIdentifierUpdateError | UpdateProfileSuccess;

export type UpdateProfileSuccess = {
  __typename?: 'UpdateProfileSuccess';
  customer: Customer;
};

export type UpdateSavedPaymentMethodError = Error & {
  __typename?: 'UpdateSavedPaymentMethodError';
  message: Scalars['String']['output'];
};

/** A saved payment method update input type */
export type UpdateSavedPaymentMethodInput = {
  /** Card expiration month */
  expiryMonth?: InputMaybe<Scalars['TwoDigitMonth']['input']>;
  /** Card expiration year (two digits) */
  expiryYear?: InputMaybe<Scalars['TwoDigitYear']['input']>;
  /** Url to the image that visually represents the saved card */
  imageUrl?: InputMaybe<Scalars['URL']['input']>;
  /** The payment method name */
  name?: InputMaybe<Scalars['NonEmptyString']['input']>;
  /** The payment method identifier */
  paymentMethodId: Scalars['UUID']['input'];
  /** Card security code */
  securityCode?: InputMaybe<Scalars['NonEmptyString']['input']>;
};

export type UpdateSavedPaymentMethodResponse = UpdateSavedPaymentMethodError | UpdateSavedPaymentMethodSuccess;

export type UpdateSavedPaymentMethodSuccess = {
  __typename?: 'UpdateSavedPaymentMethodSuccess';
  paymentMethod: CustomerSavedPaymentMethod;
};

/**
 * Object representing what the effect of this order will have on a user's loyalty account
 * "Earned" being how much a metric will increment as a result of this order
 * "Burned" being how many a metric will decrement as a result of this order
 */
export type UpdatedLoyaltyMetricsValue = {
  __typename?: 'UpdatedLoyaltyMetricsValue';
  /** The amount of points the user has burned as part of this transaction */
  burned: Scalars['NonNegativeInt']['output'];
  /** The amount of points the user has earned as part of this transaction */
  earned: Scalars['NonNegativeInt']['output'];
  /** List of sources that contributed to the total amount of points earned. */
  earnedSources: Array<LoyaltyMetricSource>;
};

/** Information about the user */
export type UserInformation = {
  __typename?: 'UserInformation';
  /** Corresponds to value of an identifier used during registration (customer.profile[customer.profile.registrationIdentifierType]) */
  displayName: Scalars['String']['output'];
  /** Corresponds to customer.customer_id but is encoded in base64 */
  id: Scalars['ID']['output'];
  /** Corresponds to value of an identifier used during registration (customer.profile[customer.profile.registrationIdentifierType]) */
  name: Scalars['String']['output'];
};

/** A requirement that defines whether or not a customer needs to be registered to use an online promotion. */
export type UserStatusRequirement = {
  __typename?: 'UserStatusRequirement';
  /** Is the user registered? */
  isRegisteredUser: Scalars['Boolean']['output'];
  /** The requirement identifier. */
  requirementId: Scalars['UUID']['output'];
};

/**
 * Promotion is not satisfied due to not meeting the registered user requirement for the promo.
 * Prompt customer to register, or remove the promotion from the cart.
 */
export type UserStatusRequirementNotMet = PromotionNotAppliedReason & {
  __typename?: 'UserStatusRequirementNotMet';
  message: Scalars['String']['output'];
};

/** Inactive offer error type of the validateLoyaltyOffers query */
export type ValidLoyaltyOfferNotActiveError = Error & ValidateLoyaltyOfferError & {
  __typename?: 'ValidLoyaltyOfferNotActiveError';
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Offer not found error type of the validateLoyaltyOffers query */
export type ValidLoyaltyOfferNotFoundError = Error & ValidateLoyaltyOfferError & {
  __typename?: 'ValidLoyaltyOfferNotFoundError';
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Redemption limit error type of the validateLoyaltyOffers query */
export type ValidLoyaltyOfferRedemptionLimitError = Error & ValidateLoyaltyOfferError & {
  __typename?: 'ValidLoyaltyOfferRedemptionLimitError';
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
  /** The number of times the offer can be redeemed */
  redeemableCount: Scalars['NonNegativeInt']['output'];
  /** The number of times the offer was passed in, that surpasses the number of allowable instances */
  rejectedCount: Scalars['NonNegativeInt']['output'];
};

/** Unknown error type of the validateLoyaltyOffers query */
export type ValidLoyaltyOfferUnknownError = Error & ValidateLoyaltyOfferError & {
  __typename?: 'ValidLoyaltyOfferUnknownError';
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Error interface of the validateLoyaltyOffers query */
export type ValidateLoyaltyOfferError = {
  /** Loyalty Offer Identifier */
  loyaltyOfferId: Scalars['ExternalID']['output'];
  /** Error message */
  message: Scalars['String']['output'];
};

/** Response for validateLoyaltyOffers */
export type ValidateLoyaltyOffersResponse = ValidateLoyaltyOffersSuccess;

/** Returns when validateLoyaltyOffers successfully validate requested loyalty offers/rewards */
export type ValidateLoyaltyOffersSuccess = {
  __typename?: 'ValidateLoyaltyOffersSuccess';
  /** Errors */
  errors: Array<ValidateLoyaltyOfferError>;
  /** List of valid loyalty offers */
  validLoyaltyOffers: Array<LoyaltyOffer>;
};

/** A pricing effect that takes a variable fixed amount of the price off the item/order. */
export type VariableAmountOffPromotion = {
  __typename?: 'VariableAmountOffPromotion';
  /** Optional field indicating the maximum amount off a data manager can configure an open-ended discount to be, the minimum allowable value is 1. If not present, open-ended discounts will have no restrictions on their amounts. */
  maximumAmount?: Maybe<Scalars['PositiveInt']['output']>;
  /** Required field indicating the minimum amount off a data manager can configure an open-ended discount to be, the minimum allowable value is 0 */
  minimumAmount: Scalars['NonNegativeInt']['output'];
};

/** A pricing effect that sets the item price to a variable fixed amount. */
export type VariableFixedPricePromotion = {
  __typename?: 'VariableFixedPricePromotion';
  /** Optional field indicating the maximum fixed price a data manager can configure an open-ended discount to be, the minimum allowable value is 1. If not present, open-ended discounts will have no restrictions on their amounts. */
  maximumFixedPrice?: Maybe<Scalars['PositiveInt']['output']>;
  /** Required field indicating the minimum fixed price a data manager can configure an open-ended discount to be, the minimum allowable value is 0 */
  minimumFixedPrice: Scalars['NonNegativeInt']['output'];
};

/** A pricing effect that takes a variable percentage of the price off the item/order. */
export type VariablePercentOffPromotion = {
  __typename?: 'VariablePercentOffPromotion';
  /** Optional field indicating the maximum discount amount to be applied by the effect */
  maxPromotionAmount?: Maybe<Scalars['PositiveInt']['output']>;
  /** Optional field indicating the maximum percentage off a data manager can configure an open-ended discount to be, the minimum allowable value is 1. If not present, open-ended discounts will have no restrictions on their amounts. */
  maximumPercentage?: Maybe<Scalars['PositiveInt']['output']>;
  /** Required field indicating the minimum percentage off a data manager can configure an open-ended discount to be, the minimum allowable value is 0 */
  minimumPercentage: Scalars['NonNegativeInt']['output'];
};

export type VariantAvailabilityDeadline = PickupDeadline & {
  __typename?: 'VariantAvailabilityDeadline';
  lineItem: CartLineItem;
  time: Scalars['DateTime']['output'];
  variantCode: Scalars['ExternalID']['output'];
};

export type VariantCategoryItem = {
  __typename?: 'VariantCategoryItem';
  variant: ProductVariant;
};

/** Represents types of verification process - MAGIC_CODE or OTP */
export enum VerificationProcessType {
  /** Opaque alpha-numeric code of length 64, convenient to be used with links to be followed by the Customer */
  MagicCode = 'MAGIC_CODE',
  /** Short (default length 6) numeric code, convenient for manual input by the Customer */
  Otp = 'OTP'
}

/** Input to verifyPasskeySetup mutation */
export type VerifyPasskeySetupInput = {
  /** Client extension results */
  clientExtensionResults: ClientExtensionResultsInput;
  /** Credential identifier */
  id: Scalars['ID']['input'];
  /** Credential identifier */
  rawId: Scalars['NonEmptyString']['input'];
  /** Authenticator result */
  response: AuthenticatorResultDescriptionSetupInput;
  /** Type. Only 'public-key' is supported */
  type: Scalars['NonEmptyString']['input'];
};

/** Represents response to verifyPasskeySetup */
export type VerifyPasskeySetupResponse = CustomerNotFoundError | InvalidVerifyPasskeySetupInputError | NoPasskeyChallengeError | PasskeySetupNotVerifiedError | VerifyPasskeySetupSuccess;

/** Represents successful result of verifyPasskeySetup processing */
export type VerifyPasskeySetupSuccess = {
  __typename?: 'VerifyPasskeySetupSuccess';
  /** Customer profile information */
  customer: Customer;
};

export type YumSupergraphMetadata = {
  __typename?: 'YumSupergraphMetadata';
  /** @deprecated eJztmd+PokgQx/+VTj+biz8AHd9mRBMujrO3OvOymUxaaKVvsNs0jVlj+N8vjagovTognLuGeZkIRVHV9a1PF7CBK8x9wijswlUD1qBDOLYFWWEfdn+81+DcY1PkWc44mM45Wrpj28ULBLsb+EmoA7vQZHawwFTIa/GMUCIIo/LivUWfBovJeonN/WlYgxQtcMLLSP6swRXyAgy7sIdsF/cYFZx5Y5stMQzToUXGqTu9yaMZbvXt9Wlo9dL+w9p1br9bb4+TvsJv0rO5O5XBs51YG+ke8XlUgKOVsOgyEFljXqCfj/NoqcV6eWrnyBJedGFRAcNza5krMH8ngdxxKQRVeJSEupgT8Xz9Kj4x5mFEVTG+1yDHS4wEmnoYdmfI83ENesxGqb47cTqw+kPzw+wPrJE1sV5GMJHvienL09/93uSMgTWa9L8PHnv9Mzavo+gm18odBcItVuacedhX1YfRUeB5cYVOTg6JL9Rnzl729ZqPBSd0DkP5d6nqgge3LfpxrwjMZ8jGGRk/Yk7UJWR3fYz1o9TT0imGj4/xwQxMjI8k846UlzA26jAMo2rNCPacozsO5JEsNHFOg38vS3qWCZWiSxT5ZfovtkXGCv8TYL6+WOIvrpaDfZuTZfTrcMdt15zWYYCF7WIfIApYFDiYkxWmgAgfWOZfsAanHrM/t40UXkqDxkLNQqAs0VomYDMgXBwHmzW+rVL+X2lc4XLb9+d23+uKP2TsM1gCWTUfTNcAAY/4Qi6xZfp5au+XWfyJi/fxyZvlCZI4v992thXO16STM9CsiisDcb3AF2yBeYpy+cMscPe4dis9O3t9eQvdz1unO6is7VE/HPlX94vvIo6dD6kFX84hYWZFZdbwOTBdGEVidVglEvr11TJhNAxKG18gLmC3oXV07aEGsbxC/tBbUv2FGGnqpr5Wa594fb3U4sZRaE2tpmSBwgJwMMRzZK/HgvH0aFsRoSIC9KU0PmiwmG73jFKfJU97WTdanbiTdUPT0s2e0UC/IxIcF6YIFjwF1PEqDFQYUDiYRtroxQ+W5QTZ/ykwp8hTjgdto6HvN/W20dRVO38uIyPjo92F1y+YBuUt0bP0rkpJ7yRSMprqvHMYte6ImAcNA1klsIn+WQ4Ii+Rnz2XErihaUVT1eBVp45YU7bQah/buaA0lA/IYNQul6HQ/ipSzSPGoo0qrbSTS6qghmcfonkh60DHYVgpswK/pWhRfv3HmBLao0FqhNe1guRXHLdnaeDi8dmo36w9KKuQwatTvYEJtas1ESpqhzDuPUfuOuJoQcTkjaozQN8QJohVJK5IqHKy24rglSbVmYrbUWuoBNI9RsVPq8jCQlLNKu4lHlZjRTiTWVrz6zGl0T+9IE1IGcbHABpyhbFGcfY732IquFV3T09cNvq6263oChHVd/WY0j5Hq9emfyotdcYpAQPVNtWLALxxEn+5GJX9SPTNh6Vq7vvsoqnXqiq+m2Qwad4SAo9qccGBsIw/xjByIgBxe6yVRTRlV+B+9CasJ */
  GLOBAL_ID_EXTENSIONS?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
};
