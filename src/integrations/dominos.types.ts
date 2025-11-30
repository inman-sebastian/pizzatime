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
  Long: { input: any; output: any; }
};

export enum AccountStatus {
  Active = 'ACTIVE',
  Inactive = 'INACTIVE'
}

export enum Action {
  Add = 'ADD',
  Swap = 'SWAP'
}

/**  AddProductBuilderToCartInput is used to add a product to the cart based on the productCode */
export type AddProductBuilderToCartInput = {
  /**  addToCartInput is the input that will be used to add the product to the cart */
  addToCartInput: AddToCartInput;
  /**  cartId is the cart that the product will be added */
  cartId: Scalars['String']['input'];
  dealCode?: InputMaybe<Scalars['String']['input']>;
  /**  storeId is the store of the cart that the product will be added */
  storeId: Scalars['String']['input'];
};

export type AddStJudeRoundUpToCartUpdateProfileResponse = {
  __typename?: 'AddStJudeRoundUpToCartUpdateProfileResponse';
  productAdded?: Maybe<Scalars['Boolean']['output']>;
  profileUpdated?: Maybe<Scalars['Boolean']['output']>;
};

export type AddToCartInput = {
  /**  base is the base of the product that will be added to the cart */
  base: Scalars['String']['input'];
  /**  instructions are the cooking instructions of the product that will be added to the cart */
  instructions?: InputMaybe<Array<InputMaybe<ProductInstructionInput>>>;
  /**  options are the parts of the product that will be added to the cart */
  options?: InputMaybe<Array<InputMaybe<OptionInput>>>;
  /**  productCode is the code of the product that will be added to the cart */
  productCode: Scalars['String']['input'];
  /**  quantity of the product that will be added to the cart */
  quantity: Scalars['Int']['input'];
  /**  sideOptions are the sides of the product that will be added to the cart */
  sideOptions?: InputMaybe<Array<InputMaybe<SideOptionInput>>>;
  /**  size is the size of the product that will be added to the cart */
  size: Scalars['String']['input'];
  /**  upsellProductOptionIds that will used to overwrite options portion */
  upsellProductOptionIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
};

export type AddedDeal = {
  __typename?: 'AddedDeal';
  addDeal?: Maybe<Scalars['Boolean']['output']>;
  message?: Maybe<Scalars['String']['output']>;
};

/**  Address is the object that represents the address */
export type Address = {
  __typename?: 'Address';
  /**  addressLine2 is the address line 2 of the address */
  addressLine2?: Maybe<Scalars['String']['output']>;
  /**  addressLine3 is the address line 2 of the address */
  addressLine3?: Maybe<Scalars['String']['output']>;
  /**  addressLine4 is the address line 2 of the address */
  addressLine4?: Maybe<Scalars['String']['output']>;
  /**  addressType is the type of the address */
  addressType?: Maybe<Scalars['String']['output']>;
  /**  buildingId is the building id of the address if it is a building */
  buildingId?: Maybe<Scalars['String']['output']>;
  /**  campusId is the campus id of the address if it is a campus */
  campusId?: Maybe<Scalars['String']['output']>;
  /**  city is the city of the address */
  city?: Maybe<Scalars['String']['output']>;
  /**  countyName is the county name of the address */
  countyName?: Maybe<Scalars['String']['output']>;
  /**  countyNumber is the county number of the address */
  countyNumber?: Maybe<Scalars['String']['output']>;
  /**  deliveryInstructions is the delivery instructions of the address */
  deliveryInstructions?: Maybe<Scalars['String']['output']>;
  /**  id is the id of the address */
  id?: Maybe<Scalars['String']['output']>;
  /**  isDefault is a boolean that defines if the address is the default address */
  isDefault?: Maybe<Scalars['Boolean']['output']>;
  /**  location is the location of the address */
  location?: Maybe<Scalars['String']['output']>;
  /**  name is the name of the address */
  name?: Maybe<Scalars['String']['output']>;
  /**  neighborhood is the neighborhood of the address */
  neighborhood?: Maybe<Scalars['String']['output']>;
  /**  organizationName is the organization name of the address if it is an organization */
  organizationName?: Maybe<Scalars['String']['output']>;
  /**  postalCode is the postal code of the address */
  postalCode?: Maybe<Scalars['String']['output']>;
  /**  propertyNumber is the property number of the address */
  propertyNumber?: Maybe<Scalars['String']['output']>;
  /**  propertyType is the property type of the address */
  propertyType?: Maybe<Scalars['String']['output']>;
  /**  region is the region of the address */
  region?: Maybe<Scalars['String']['output']>;
  /**  street is the street of the address */
  street?: Maybe<Scalars['String']['output']>;
  /**  streetField1 is the street field 1 of the address */
  streetField1?: Maybe<Scalars['String']['output']>;
  /**  streetField2 is the street field 1 of the address */
  streetField2?: Maybe<Scalars['String']['output']>;
  /**  streetName is the street name of the address */
  streetName?: Maybe<Scalars['String']['output']>;
  /**  streetNumber is the street number of the address */
  streetNumber?: Maybe<Scalars['String']['output']>;
  /**  streetRange is the street range of the address */
  streetRange?: Maybe<Scalars['String']['output']>;
  /**  unitNumber is the unit number of the address */
  unitNumber?: Maybe<Scalars['String']['output']>;
  /**  unitType is the unit type of the address */
  unitType?: Maybe<Scalars['String']['output']>;
  /**  updateTime is the time of the last update of the address */
  updateTime?: Maybe<Scalars['String']['output']>;
};

export type Adjustment = {
  __typename?: 'Adjustment';
  items?: Maybe<Array<Maybe<AdjustmentItem>>>;
  total?: Maybe<Scalars['Float']['output']>;
};

export type AdjustmentInput = {
  items?: InputMaybe<Array<InputMaybe<AdjustmentItemInput>>>;
  total: Scalars['Float']['input'];
};

export type AdjustmentItem = {
  __typename?: 'AdjustmentItem';
  amount?: Maybe<Scalars['Float']['output']>;
  tier?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type AdjustmentItemInput = {
  amount: Scalars['Float']['input'];
  tier: Scalars['Int']['input'];
  type: Scalars['String']['input'];
};

export type Advertisement = {
  __typename?: 'Advertisement';
  CTALabel?: Maybe<Scalars['String']['output']>;
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  description?: Maybe<Scalars['String']['output']>;
  disclaimer?: Maybe<Scalars['String']['output']>;
  isAdvertised?: Maybe<Scalars['Boolean']['output']>;
  legalText?: Maybe<Scalars['String']['output']>;
  /**
   *  locationDerived legal text = disclaimer + legalText when unlocated
   *  and just legalText without disclaimer prefixed when located
   */
  locationDerivedLegalText?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Price>;
  title?: Maybe<Scalars['String']['output']>;
};

export type AmountsBreakdown = {
  __typename?: 'AmountsBreakdown';
  bottle?: Maybe<Scalars['Float']['output']>;
  deliveryFee?: Maybe<Scalars['Float']['output']>;
  foodAndBeverage?: Maybe<Scalars['Float']['output']>;
  savings?: Maybe<Scalars['Float']['output']>;
  tax?: Maybe<Scalars['Float']['output']>;
  tax1?: Maybe<Scalars['Float']['output']>;
  tax2?: Maybe<Scalars['Float']['output']>;
  total?: Maybe<Scalars['Float']['output']>;
};

export type Answer = {
  __typename?: 'Answer';
  text: Scalars['String']['output'];
};

export type AutoAddStJudeRoundUpResponse = {
  __typename?: 'AutoAddStJudeRoundUpResponse';
  isStJudeDonationInCart?: Maybe<Scalars['Boolean']['output']>;
  prompt?: Maybe<StJudeRoundUpPrompt>;
};

export type AutoAssignStoreLocation = {
  __typename?: 'AutoAssignStoreLocation';
  deliveryAddress?: Maybe<CustomerAddress>;
  serviceMethod?: Maybe<ServiceMethod>;
  store?: Maybe<Scalars['String']['output']>;
};

/**  AutoClaimedOffers is the object that represents the offers that were auto claimed from the place order */
export type AutoClaimedOffers = {
  __typename?: 'AutoClaimedOffers';
  cot?: Maybe<Scalars['Boolean']['output']>;
  cotPromoCode?: Maybe<Scalars['String']['output']>;
};

export type Availability = {
  __typename?: 'Availability';
  isAvailable?: Maybe<Scalars['Boolean']['output']>;
};

export type AvailableSizes = {
  __typename?: 'AvailableSizes';
  code?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sortSeq?: Maybe<Scalars['String']['output']>;
};

export type BackgroundImage = {
  __typename?: 'BackgroundImage';
  large: Scalars['String']['output'];
  medium: Scalars['String']['output'];
  small: Scalars['String']['output'];
};

export type Base = {
  __typename?: 'Base';
  allowedSeasonings?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  availableSizes?: Maybe<Array<Maybe<AvailableSizes>>>;
  code?: Maybe<Scalars['String']['output']>;
  defaultSeasoning?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  isNew?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sortSeq?: Maybe<Scalars['Int']['output']>;
  tier1?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  tier2?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  tier3?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  tier4?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  upChargeDisclaimer?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type BaseSelectionBuilder = {
  __typename?: 'BaseSelectionBuilder';
  label?: Maybe<Scalars['String']['output']>;
};

export type BounceBackOfferClaim = {
  __typename?: 'BounceBackOfferClaim';
  /**  The email address that the promotion code is linked to */
  email: Scalars['String']['output'];
  /**  The date that the offer is valid to */
  endDate: Scalars['String']['output'];
  /**  The promotion code that is being claimed */
  promoCode: Scalars['String']['output'];
  /**  The date that the offer is valid from */
  startDate: Scalars['String']['output'];
};

export type BounceBackOfferClaimInput = {
  /**  The ID of the bounce back offer being claimed */
  bounceBackOfferId: Scalars['String']['input'];
  /**  The email address used on the placed order */
  email: Scalars['String']['input'];
  /**  The pulse order GUID for the order that the bounce back offer is being claimed against */
  storeOrderGuid: Scalars['String']['input'];
};

export type BounceBackOfferEligibility = {
  __typename?: 'BounceBackOfferEligibility';
  bounceBackOfferId: Scalars['String']['output'];
  email: Scalars['String']['output'];
};

export type BounceBackOfferEligibilityInput = {
  email: Scalars['String']['input'];
  orderId: Scalars['String']['input'];
  serviceMethod: Scalars['String']['input'];
  storeOrderGuid: Scalars['String']['input'];
};

export type BounceBackOfferTermsAndConditions = {
  __typename?: 'BounceBackOfferTermsAndConditions';
  /**  Terms and conditions for the bounce back offer */
  termsAndConditions?: Maybe<Scalars['String']['output']>;
};

export type Braintree = {
  __typename?: 'Braintree';
  token: Scalars['String']['output'];
};

export type BraintreeInput = {
  storeId: Scalars['String']['input'];
};

export type BundleDeal = {
  __typename?: 'BundleDeal';
  callout?: Maybe<Scalars['String']['output']>;
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  dealCode?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  descriptionMd?: Maybe<Scalars['String']['output']>;
  productGroups?: Maybe<Array<Maybe<BundleProductGroups>>>;
  tags?: Maybe<CategoryTags>;
  title?: Maybe<Scalars['String']['output']>;
};

export type BundleInput = {
  dealCode: Scalars['String']['input'];
  products: Array<InputMaybe<BundleProductInput>>;
};

export type BundleProduct = {
  __typename?: 'BundleProduct';
  callout?: Maybe<Scalars['String']['output']>;
  calloutInProgress?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  discountPrice?: Maybe<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['String']['output']>;
  tileType?: Maybe<Scalars['String']['output']>;
};

export type BundleProductGroups = {
  __typename?: 'BundleProductGroups';
  maximumQty?: Maybe<Scalars['Int']['output']>;
  products?: Maybe<Array<Maybe<BundleProduct>>>;
  requiredQty?: Maybe<Scalars['Int']['output']>;
};

export type BundleProductInput = {
  code: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
};

export type Campaign = {
  __typename?: 'Campaign';
  tiles?: Maybe<Array<Maybe<CampaignTiles>>>;
  title?: Maybe<Scalars['String']['output']>;
};

export type CampaignLocationInput = {
  location: CampaignTilesLocation;
};

export enum CampaignTileCategory {
  Deals = 'DEALS',
  NonProducts = 'NON_PRODUCTS',
  Products = 'PRODUCTS',
  Rewards = 'REWARDS'
}

export type CampaignTileForLocation = {
  __typename?: 'CampaignTileForLocation';
  bubbleMd?: Maybe<Scalars['String']['output']>;
  buttonText?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  codeType?: Maybe<Scalars['String']['output']>;
  descriptionMd?: Maybe<Scalars['String']['output']>;
  imageConfig?: Maybe<CampaignTileImageConfig>;
  leadInLineMd?: Maybe<Scalars['String']['output']>;
  legalMd?: Maybe<Scalars['String']['output']>;
  offerDetailsModal?: Maybe<OfferDetailsModal>;
  offerDetailsText?: Maybe<Scalars['String']['output']>;
  subjectLineMd?: Maybe<Scalars['String']['output']>;
  tagText?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type CampaignTileImageConfig = {
  __typename?: 'CampaignTileImageConfig';
  allDimensions?: Maybe<CampaignTileImageDimensions>;
  alt?: Maybe<Scalars['String']['output']>;
  src?: Maybe<Scalars['String']['output']>;
};

export type CampaignTileImageCrop = {
  __typename?: 'CampaignTileImageCrop';
  height?: Maybe<Scalars['Int']['output']>;
  width?: Maybe<Scalars['Int']['output']>;
  x?: Maybe<Scalars['Int']['output']>;
  y?: Maybe<Scalars['Int']['output']>;
};

export type CampaignTileImageCropWrapper = {
  __typename?: 'CampaignTileImageCropWrapper';
  crop?: Maybe<CampaignTileImageCrop>;
  src?: Maybe<Scalars['String']['output']>;
};

export type CampaignTileImageDimensions = {
  __typename?: 'CampaignTileImageDimensions';
  lg?: Maybe<CampaignTileImageCropWrapper>;
  md?: Maybe<CampaignTileImageCropWrapper>;
  sm?: Maybe<CampaignTileImageCropWrapper>;
  xl?: Maybe<CampaignTileImageCropWrapper>;
};

export type CampaignTiles = {
  __typename?: 'CampaignTiles';
  CTALabel?: Maybe<Scalars['String']['output']>;
  advertisement?: Maybe<Advertisement>;
  altText?: Maybe<Scalars['String']['output']>;
  category?: Maybe<CampaignTileCategory>;
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  desktopImage?: Maybe<Scalars['String']['output']>;
  disclaimer?: Maybe<Scalars['String']['output']>;
  embeddedDeal?: Maybe<Deal>;
  legalDescription?: Maybe<Scalars['String']['output']>;
  logoAltText?: Maybe<Scalars['String']['output']>;
  logoImage?: Maybe<Scalars['String']['output']>;
  mobileImage?: Maybe<Scalars['String']['output']>;
  shortDescription?: Maybe<Scalars['String']['output']>;
  tabletImage?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type CampaignTilesByLocation = {
  __typename?: 'CampaignTilesByLocation';
  headingText?: Maybe<Scalars['String']['output']>;
  tiles?: Maybe<Array<Maybe<CampaignTileForLocation>>>;
};

export enum CampaignTilesLocation {
  DealsPageNational = 'DEALS_PAGE_NATIONAL',
  HomePageExploreMore = 'HOME_PAGE_EXPLORE_MORE',
  HomePageWhatsNew = 'HOME_PAGE_WHATS_NEW',
  MenuPageFeatured = 'MENU_PAGE_FEATURED',
  Modal = 'MODAL'
}

/**  Campaigns Section: Start */
export type CampaignTranslation = {
  __typename?: 'CampaignTranslation';
  altText?: Maybe<Scalars['String']['output']>;
  ctaText?: Maybe<Scalars['String']['output']>;
  desktopImage?: Maybe<Scalars['String']['output']>;
  disclaimer?: Maybe<Scalars['String']['output']>;
  mobileImage?: Maybe<Scalars['String']['output']>;
  ribbon?: Maybe<Scalars['String']['output']>;
  shortDescription?: Maybe<Scalars['String']['output']>;
  tabletImage?: Maybe<Scalars['String']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type Campaigns = {
  __typename?: 'Campaigns';
  endDate?: Maybe<Scalars['String']['output']>;
  fridayEndTime?: Maybe<Scalars['String']['output']>;
  fridayStartTime?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  mondayEndTime?: Maybe<Scalars['String']['output']>;
  mondayStartTime?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  saturdayEndTime?: Maybe<Scalars['String']['output']>;
  saturdayStartTime?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['String']['output']>;
  sundayEndTime?: Maybe<Scalars['String']['output']>;
  sundayStartTime?: Maybe<Scalars['String']['output']>;
  thursdayEndTime?: Maybe<Scalars['String']['output']>;
  thursdayStartTime?: Maybe<Scalars['String']['output']>;
  tiles?: Maybe<Array<Maybe<Tiles>>>;
  tuesdayEndTime?: Maybe<Scalars['String']['output']>;
  tuesdayStartTime?: Maybe<Scalars['String']['output']>;
  wednesdayEndTime?: Maybe<Scalars['String']['output']>;
  wednesdayStartTime?: Maybe<Scalars['String']['output']>;
};

export type CampusBuilding = {
  __typename?: 'CampusBuilding';
  buildingId?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  instructions?: Maybe<Scalars['String']['output']>;
  latitude?: Maybe<Scalars['String']['output']>;
  longitude?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  room?: Maybe<Scalars['Boolean']['output']>;
  siteId?: Maybe<Scalars['String']['output']>;
  siteName?: Maybe<Scalars['String']['output']>;
  siteType?: Maybe<Scalars['String']['output']>;
  storeId?: Maybe<Scalars['String']['output']>;
  streetName?: Maybe<Scalars['String']['output']>;
  streetNumber?: Maybe<Scalars['String']['output']>;
  validCoordinates?: Maybe<Scalars['Boolean']['output']>;
};

export type CampusRegion = {
  __typename?: 'CampusRegion';
  abbreviation?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  marketCode?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type CampusSite = {
  __typename?: 'CampusSite';
  commonName?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['Int']['output']>;
  locationType?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  regionId?: Maybe<Scalars['Int']['output']>;
};

/**  CardType is used to define the type of the card */
export enum CardType {
  Amex = 'AMEX',
  Carteblanche = 'CARTEBLANCHE',
  Diners = 'DINERS',
  Discover = 'DISCOVER',
  Enroute = 'ENROUTE',
  Jcb = 'JCB',
  Mastercard = 'MASTERCARD',
  Optima = 'OPTIMA',
  Visa = 'VISA'
}

export type CarryoutAvailability = {
  __typename?: 'CarryoutAvailability';
  carryout?: Maybe<Availability>;
  carside?: Maybe<Availability>;
  pickUp?: Maybe<Availability>;
};

export type CarryoutType = {
  __typename?: 'CarryoutType';
  carryout?: Maybe<Availability>;
  carside?: Maybe<Availability>;
  pickup?: Maybe<Availability>;
};

export type CarsideOrder = {
  __typename?: 'CarsideOrder';
  autoCheckInEnabled?: Maybe<Scalars['Boolean']['output']>;
  autoCheckedIn?: Maybe<Scalars['Boolean']['output']>;
  customerStillWaiting?: Maybe<Scalars['Boolean']['output']>;
  orderPlacement?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

/**  Cart is the object that represents the cart */
export type Cart = {
  __typename?: 'Cart';
  /**  balanceDue is the total that will need to be payed */
  balanceDue?: Maybe<Scalars['Float']['output']>;
  /**  cartDeals is visual representation of the deals with code, name, descriptions and the products that are part of the deal */
  cartDeals?: Maybe<Array<Maybe<CartDeal>>>;
  /**  channel of the cart, the ordering platform, can be: Pulse by example */
  channel: Scalars['String']['output'];
  /**  charges are the charges of the cart */
  charges?: Maybe<Charges>;
  /**  currency is the currency of the cart */
  currency?: Maybe<Scalars['String']['output']>;
  dealProductInstances?: Maybe<Array<Maybe<DealProductInstance>>>;
  /**  deals is the coupons of the cart */
  deals?: Maybe<Array<Maybe<DealCoupon>>>;
  /**  delivery is the delivery information of the cart */
  delivery?: Maybe<Delivery>;
  disclaimerDescriptions?: Maybe<Array<Maybe<DisclaimerDescription>>>;
  /**  estimatedWaitMinutes is the estimated wait time stamp in minutes */
  estimatedWaitMinutes?: Maybe<Scalars['String']['output']>;
  /**  etaMinutes is the estimated time of arrival in minutes */
  etaMinutes?: Maybe<Scalars['Int']['output']>;
  /**  id is the unique identifier of the cart, cartId is the same as id */
  id: Scalars['String']['output'];
  /**  isMissingDeals is a boolean that defines if the cart is missing deals after migrating from the previous cart */
  isMissingDeals?: Maybe<Scalars['Boolean']['output']>;
  /**  isMissingProducts is a boolean that defines if the cart is missing products after migrating from the previous cart */
  isMissingProducts?: Maybe<Scalars['Boolean']['output']>;
  isProp65WarningRequired?: Maybe<Scalars['Boolean']['output']>;
  /**  locale is the language of the cart */
  locale: Scalars['String']['output'];
  /**  market is the market cart, can be US, and others country codes */
  market?: Maybe<Scalars['String']['output']>;
  /**
   *  nonDealProducts are the products that are not part of a deal #deprecated
   * @deprecated Use regularRenderedProducts instead
   */
  nonDealProducts?: Maybe<Array<Maybe<CartProduct>>>;
  /**  oloDeliveryMethod is the delivery method of the cart */
  oloDeliveryMethod?: Maybe<Scalars['String']['output']>;
  /**  oloDeliveryTo is the delivery address of the cart */
  oloDeliveryTo?: Maybe<Scalars['String']['output']>;
  /**  oloPaymentMethod is the payment method of the cart */
  oloPaymentMethod?: Maybe<Scalars['String']['output']>;
  /**  oloPowerOrderId is the power order id of the cart */
  oloPowerOrderId?: Maybe<Scalars['String']['output']>;
  /**  oloStoreOrderId is the store order id of the cart */
  oloStoreOrderId?: Maybe<Scalars['String']['output']>;
  optIns: Array<Maybe<OptIn>>;
  /**  paymentOptions is the payment options that the cart accepts */
  paymentOptions?: Maybe<Array<Maybe<PaymentOption>>>;
  /**  products are all products together having a deal or not */
  products?: Maybe<Array<Maybe<CartProduct>>>;
  prop65WarningMessage?: Maybe<Scalars['String']['output']>;
  /**  products in the cart in no deal or in wholeCartDeal */
  regularRenderedProducts?: Maybe<Array<Maybe<CartProduct>>>;
  /**  serviceMethod is the service method of the cart */
  serviceMethod: ServiceMethod;
  /**  status is the status of the cart */
  status: StatusType;
  /** stepUpsell is the step upsell of the cart */
  stepUpsell?: Maybe<StepUpsell>;
  /**  storeId of the store that the cart was created */
  storeId: Scalars['String']['output'];
  /**  summaryCharges is the summary of the charges */
  summaryCharges: SummaryCharges;
  /**  taxExemptions */
  taxExemptions?: Maybe<Array<Maybe<TaxExemption>>>;
  /**  timing is the timing of the cart */
  timing: Timing;
};

/**  CartDeal is the object that represents the visual deal of the cart */
export type CartDeal = {
  __typename?: 'CartDeal';
  /**  properties related to a deal that can have more products added to it */
  addMoreProducts?: Maybe<CartDealAddMoreProducts>;
  /**  if it's a redeemable deal */
  baseRedeemCoupon?: Maybe<Scalars['Boolean']['output']>;
  /**  code of the deal */
  code: Scalars['String']['output'];
  /**  description of the deal */
  description?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  /**  inline upsell for cart deal ex. inline upsell for M&M */
  inlineUpsell?: Maybe<InlineUpsell>;
  isBundle?: Maybe<Scalars['Boolean']['output']>;
  isEditable?: Maybe<Scalars['Boolean']['output']>;
  isForcedIncomplete?: Maybe<Scalars['Boolean']['output']>;
  /**  loyalty points needed to redeem */
  loyaltyPoints?: Maybe<Scalars['Int']['output']>;
  /**  if it's redeemable */
  ltyRedemptionMenu?: Maybe<Scalars['Boolean']['output']>;
  /**  name of the deal */
  name?: Maybe<Scalars['String']['output']>;
  /**  flag to tell if a deal is national or not */
  national?: Maybe<Scalars['Boolean']['output']>;
  parentDealCode?: Maybe<Scalars['String']['output']>;
  /**  price of the deal */
  priceInfo?: Maybe<Scalars['String']['output']>;
  /**  products that are part of the deal */
  products?: Maybe<Array<Maybe<CartProduct>>>;
  tileType?: Maybe<Scalars['String']['output']>;
  /**  virtual code of the deal */
  virtualCode?: Maybe<Scalars['String']['output']>;
  wholeCart?: Maybe<Scalars['Boolean']['output']>;
};

export type CartDealAddMoreProducts = {
  __typename?: 'CartDealAddMoreProducts';
  /**  action if more products can be added to the deal */
  action?: Maybe<DealAction>;
  /**  action id if more products can be add to the deal */
  actionId?: Maybe<Scalars['String']['output']>;
  /**  action label used for filling the navigation breadcrumb while adding a new product */
  actionLabel?: Maybe<Scalars['String']['output']>;
  /**  progress message for adding more products */
  progress?: Maybe<Scalars['String']['output']>;
  slotCode?: Maybe<Scalars['String']['output']>;
};

/**  CartDeliveryLdas is the object that represents the delivery ldas */
export type CartDeliveryLdas = {
  __typename?: 'CartDeliveryLdas';
  /**  description is the description of the lda */
  description?: Maybe<Scalars['String']['output']>;
  /**  name is the name of the lda */
  name?: Maybe<Scalars['String']['output']>;
};

export type CartFilterInput = {
  cartId: Scalars['String']['input'];
  productInstanceId: Scalars['String']['input'];
};

/**  CartInput is used to create a new cart */
export type CartInput = {
  /**  flag to check if deals with service method compatibility issues should be removed */
  forceRemoveDeal?: InputMaybe<Scalars['Boolean']['input']>;
  /**  location is the delivery address of the new cart, even if the serviceMethod is CARRYOUT */
  location?: InputMaybe<LocationInput>;
  /**  previous cartId if the new cart will be based in other cart */
  previousCartId?: InputMaybe<Scalars['String']['input']>;
  /**  storeId of the previous cartId */
  previousStoreId?: InputMaybe<Scalars['String']['input']>;
  /**  service method of the new cart, default is CARRYOUT */
  serviceMethod: ServiceMethod;
  /**  storeId of the new cart */
  storeId: Scalars['Int']['input'];
  /**  timing of the new cart, default is ASAP */
  timing: TimingInput;
};

export enum CartOptInType {
  Forks = 'FORKS'
}

/**  CartProduct is the object that represents the product of the cart */
export type CartProduct = {
  __typename?: 'CartProduct';
  /**  breadType is the type of the bread */
  breadType?: Maybe<Scalars['String']['output']>;
  customerProfileFlagControl?: Maybe<CustomerProfileFlagControl>;
  /**  description is the description of the product */
  description?: Maybe<Scalars['String']['output']>;
  disclaimerIcons?: Maybe<Array<Maybe<DisclaimerIcon>>>;
  externalId?: Maybe<Scalars['String']['output']>;
  /**  freeProductLabel is the label of the free product */
  freeProductLabel?: Maybe<Scalars['String']['output']>;
  /**  heroType helps the front end to know how to render the product image */
  heroType?: Maybe<Scalars['String']['output']>;
  /**  id is the id of the product */
  id: Scalars['String']['output'];
  /**  imageBase is the url plus focal points of the product that comes from directus */
  imageBase?: Maybe<ImageBase>;
  /**  imageUrl is the url of the image of the product that comes from directus */
  imageUrl?: Maybe<Scalars['String']['output']>;
  /**  upsellProduct is the upsell product of the product */
  inlineUpsell?: Maybe<InlineUpsell>;
  /**  instances are the instances of the product */
  instances: Array<Maybe<ProductInstance>>;
  /**  instructions are the cooking instructions of the product */
  instructions?: Maybe<Array<Maybe<ProductInstruction>>>;
  isEditable?: Maybe<Scalars['Boolean']['output']>;
  /**  price is the menu price of the product without discounts from deals */
  menuPrice?: Maybe<Scalars['Float']['output']>;
  /**  modifiers are the seasonings of the product like parmesan, garlic seasoning etc */
  modifiers?: Maybe<Array<Maybe<ProductModifier>>>;
  /**  name is the name of the product */
  name?: Maybe<Scalars['String']['output']>;
  /**  nutrition is the nutrition information of the product */
  nutrition?: Maybe<ProductNutrition>;
  /**  parts are the parts of the product like extra cheese, double meat, etc */
  parts?: Maybe<Array<Maybe<ProductPart>>>;
  /**  price is the deal price of the product with discounts from deals without taxes and surcharges */
  price?: Maybe<Scalars['Float']['output']>;
  /**  productCode is the code of the product */
  productCode?: Maybe<Scalars['String']['output']>;
  /**  productType is the type of the product */
  productType?: Maybe<Scalars['String']['output']>;
  /**  quantity is the quantity of the product */
  quantity: Scalars['Int']['output'];
  showQuantitySelector?: Maybe<Scalars['Boolean']['output']>;
  /**  sides are the sides of the product, like ketchup, mustard, etc */
  sides?: Maybe<Array<Maybe<ProductSide>>>;
  /**  sku is the sku of the product defined by variants */
  sku: Scalars['String']['output'];
  /**  sodiumWarningEnabled is a boolean that indicates if the product qualifies for sodium warning */
  sodiumWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  /**  specialInstructions label that concatenates each ProductInstruction description into a single string */
  specialInstructions?: Maybe<Scalars['String']['output']>;
  /**  sugarWarningEnabled is a boolean that indicates if the product qualifies for sodium warning */
  sugarWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  /**  tileType helps the front end to know how to render the product image */
  tileType?: Maybe<Scalars['String']['output']>;
};

/**  CartProductCharges is the object that represents the charges of the product */
export type CartProductCharges = {
  __typename?: 'CartProductCharges';
  /**  adjustments are price the adjustments of the product */
  adjustments?: Maybe<Adjustment>;
  /**  configured is the configured price of the product */
  configured: Scalars['Float']['output'];
  /**  discounts are the discounts of the product, it will contain deals */
  discounts?: Maybe<Array<Maybe<PricingDeal>>>;
  /**  royalty is the royalty of the product */
  royalty: Scalars['Float']['output'];
  /**  sides are charges of the sides in product */
  sides?: Maybe<Array<Maybe<ProductSideCharge>>>;
  /**  subtotal is the subtotal of the product */
  subtotal: Scalars['Float']['output'];
  /**  surcharges are the surcharges of the product */
  surcharges?: Maybe<Array<Maybe<ProductInstanceSurcharge>>>;
  /**  taxesInfo is the taxes information of the product */
  taxesInfo?: Maybe<TaxesInfo>;
  /**  total is the total of the instance product */
  total: Scalars['Float']['output'];
};

export type CartProductChargesInput = {
  adjustments?: InputMaybe<AdjustmentInput>;
  configured: Scalars['Float']['input'];
  discounts?: InputMaybe<Array<InputMaybe<PricingDealInput>>>;
  royalty: Scalars['Float']['input'];
  sides?: InputMaybe<Array<InputMaybe<ProductSideChargeInput>>>;
  subtotal: Scalars['Float']['input'];
  surcharges?: InputMaybe<Array<InputMaybe<ProductInstanceSurchargeInput>>>;
  taxesInfo?: InputMaybe<TaxesInfoInput>;
  total: Scalars['Float']['input'];
};

export type CartProductInput = {
  externalId?: InputMaybe<Scalars['String']['input']>;
  instances: Array<InputMaybe<ProductInstanceInput>>;
  instructions?: InputMaybe<Array<InputMaybe<ProductInstructionInput>>>;
  modifiers?: InputMaybe<Array<InputMaybe<ProductModifierInput>>>;
  parts?: InputMaybe<Array<InputMaybe<ProductPartInput>>>;
  quantity: Scalars['Int']['input'];
  sides?: InputMaybe<Array<InputMaybe<ProductSideInput>>>;
  sku: Scalars['String']['input'];
};

/**  CartSourceEventType is used to define the DSS event action */
export enum CartSourceEventType {
  EditCart = 'EditCart',
  PaymentPage = 'PaymentPage',
  PlaceOrder = 'PlaceOrder'
}

export type CartStoreChangeInput = {
  /**  previous cartId if the new cart will be based in other cart */
  previousCartId: Scalars['String']['input'];
  /**  storeId of the previous cartId */
  previousStoreId: Scalars['String']['input'];
  /**  storeId of the new cart */
  storeId: Scalars['Int']['input'];
  /**  timing of the new cart, default is ASAP */
  timing: TimingInput;
};

export type Category = {
  __typename?: 'Category';
  additionalProducts?: Maybe<Scalars['String']['output']>;
  disclaimerDescriptions?: Maybe<Array<Maybe<DisclaimerDescription>>>;
  hasNewProducts?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['String']['output'];
  image: Scalars['String']['output'];
  imageBase: ImageBase;
  isDefaultImage: Scalars['Boolean']['output'];
  isNew: Scalars['Boolean']['output'];
  isNewCrust?: Maybe<Scalars['Boolean']['output']>;
  isWide: Scalars['Boolean']['output'];
  name?: Maybe<Scalars['String']['output']>;
  products: Array<Maybe<Product>>;
  subCategories?: Maybe<Array<Maybe<Category>>>;
  tags?: Maybe<CategoryTags>;
  tileType?: Maybe<Scalars['String']['output']>;
};

export type CategoryTags = {
  __typename?: 'CategoryTags';
  style?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

export enum ChallengeStatus {
  Completed = 'COMPLETED',
  Initial = 'INITIAL',
  InProgress = 'IN_PROGRESS'
}

/**  Charges is the object that represents the charges of the cart */
export type Charges = {
  __typename?: 'Charges';
  /**  adjustments is the total of adjustments of the price */
  adjustments?: Maybe<Scalars['Float']['output']>;
  /**  discounts is the total of discounts of the charges */
  discounts?: Maybe<Scalars['Float']['output']>;
  /**  products is the price of the products */
  products?: Maybe<Scalars['Float']['output']>;
  /**  royalty is the royalty of the charges */
  royalty?: Maybe<Scalars['Float']['output']>;
  /**  subtotal is the subtotal of the charges */
  subtotal?: Maybe<Scalars['Float']['output']>;
  /**  surcharges are the surcharges of the charges */
  surcharges?: Maybe<Array<Maybe<LeviedSurcharge>>>;
  /**  tax is the total of taxes of the charges */
  tax?: Maybe<Scalars['Float']['output']>;
  /**  taxExemption is the total of tax exemptions of the charges */
  taxExemption?: Maybe<Scalars['Float']['output']>;
  /**  taxSummary is the summary of the taxes */
  taxSummary?: Maybe<Array<Maybe<TaxChargeSummary>>>;
  /**  total is the total to pay */
  total?: Maybe<Scalars['Float']['output']>;
};

export type ChargesInput = {
  adjustments?: InputMaybe<Scalars['Float']['input']>;
  discounts?: InputMaybe<Scalars['Float']['input']>;
  products?: InputMaybe<Scalars['Float']['input']>;
  royalty?: InputMaybe<Scalars['Float']['input']>;
  subtotal?: InputMaybe<Scalars['Float']['input']>;
  surcharges?: InputMaybe<Array<InputMaybe<LeviedSurchargeInput>>>;
  tax?: InputMaybe<Scalars['Float']['input']>;
  taxExemption?: InputMaybe<Scalars['Float']['input']>;
  taxSummary?: InputMaybe<Array<InputMaybe<TaxChargeSummaryInput>>>;
  total?: InputMaybe<Scalars['Float']['input']>;
};

export enum Checks {
  Cvv = 'CVV',
  /**  Checkout */
  Recaptcha = 'RECAPTCHA',
  /**  Checkout, Login - // Example to be implemented in another jira */
  VerificationCode = 'VERIFICATION_CODE',
  WarningLoyaltyCurrentlyUnavailable = 'WARNING_LOYALTY_CURRENTLY_UNAVAILABLE'
}

export type ChecksContextInput = {
  paymentMethod?: InputMaybe<PaymentInput>;
};

export type ChecksInput = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  context?: InputMaybe<ChecksContextInput>;
  intent: Intent;
  storeId?: InputMaybe<Scalars['String']['input']>;
};

export type ClaimJustification = {
  __typename?: 'ClaimJustification';
  codeId?: Maybe<Scalars['String']['output']>;
  commentCharacterLimit?: Maybe<Scalars['Int']['output']>;
  hasComment?: Maybe<Scalars['Boolean']['output']>;
  justification?: Maybe<Scalars['String']['output']>;
  questionId?: Maybe<Scalars['String']['output']>;
};

export type ClaimLoyaltyRecoveryOfferInput = {
  emailAddress?: InputMaybe<Scalars['String']['input']>;
  offerId?: InputMaybe<Scalars['String']['input']>;
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  pulseOrderGuid?: InputMaybe<Scalars['String']['input']>;
  storeNumber?: InputMaybe<Scalars['String']['input']>;
  storeOrderId?: InputMaybe<Scalars['String']['input']>;
  survey?: InputMaybe<Array<InputMaybe<DigitalInsuranceSurveyInput>>>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type ClaimOffer = {
  __typename?: 'ClaimOffer';
  code?: Maybe<Scalars['String']['output']>;
};

export type ClaimedPoints = {
  __typename?: 'ClaimedPoints';
  basePointsEarned?: Maybe<Scalars['Int']['output']>;
  bonusPointsEarned?: Maybe<Scalars['Int']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type Comment = {
  __typename?: 'Comment';
  id?: Maybe<Scalars['String']['output']>;
  placeholder?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

export type ComponentImageConfig = {
  __typename?: 'ComponentImageConfig';
  componentId?: Maybe<Scalars['String']['output']>;
  componentName?: Maybe<Scalars['String']['output']>;
  lg?: Maybe<ImageConfig>;
  md?: Maybe<ImageConfig>;
  sm?: Maybe<ImageConfig>;
  xl?: Maybe<ImageConfig>;
};

export enum ComponentImagesType {
  All = 'ALL',
  CampaignAdvertisement = 'CAMPAIGN_ADVERTISEMENT',
  CampaignMarquee = 'CAMPAIGN_MARQUEE',
  CampaignTile = 'CAMPAIGN_TILE',
  Ddp = 'DDP',
  NationalDealTile = 'NATIONAL_DEAL_TILE'
}

/**  ContactInfoInput is used to define the contact information of the person */
export type ContactInfoInput = {
  /**  email is the email of the person */
  email?: InputMaybe<Scalars['String']['input']>;
  /**  emailOfferOptInAndOut is a boolean that defines if the person wants to receive email offers */
  emailOfferOptInAndOut?: InputMaybe<Scalars['Boolean']['input']>;
  /**  firstName is the first name of the person */
  firstName: Scalars['String']['input'];
  /**  lastName is the last name of the person */
  lastName: Scalars['String']['input'];
  /**  phone is the phone of the customer */
  phone: Scalars['String']['input'];
  /**  phoneExtension is the phone extension of the person */
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  /**  phonePrefix is the phone prefix of the person */
  phonePrefix?: InputMaybe<Scalars['String']['input']>;
  /**  vehicleInfo is the vehicle information of the person if the service method is pickup_window */
  vehicleInfo?: InputMaybe<VehicleInfoInput>;
};

/**
 *  Campaigns Section: End
 *  Content Pages Section: Start
 */
export type ContentPagesByPath = {
  __typename?: 'ContentPagesByPath';
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  content?: Maybe<Scalars['String']['output']>;
  promotionalCta?: Maybe<ContentPagesPromotionalCta>;
  seo?: Maybe<ContentPagesByPathSeo>;
  subNavigation?: Maybe<ContentPagesSubNavigation>;
  templateId?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type ContentPagesByPathSeo = {
  __typename?: 'ContentPagesByPathSeo';
  metaDescription?: Maybe<Scalars['String']['output']>;
  metaKeywords?: Maybe<Scalars['String']['output']>;
  metaTitle?: Maybe<Scalars['String']['output']>;
  pageTitle?: Maybe<Scalars['String']['output']>;
};

export type ContentPagesPromotionalCta = {
  __typename?: 'ContentPagesPromotionalCta';
  description?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

export type ContentPagesSubNavigation = {
  __typename?: 'ContentPagesSubNavigation';
  links?: Maybe<Array<Maybe<ContentPagesSubNavigationLink>>>;
  title?: Maybe<Scalars['String']['output']>;
};

export type ContentPagesSubNavigationLink = {
  __typename?: 'ContentPagesSubNavigationLink';
  path?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

export type CookingInstruction = {
  __typename?: 'CookingInstruction';
  code: Scalars['String']['output'];
  name: Scalars['String']['output'];
  options: Array<Maybe<CookingInstructionOption>>;
};

export type CookingInstructionOption = {
  __typename?: 'CookingInstructionOption';
  isDefault: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  value: Scalars['String']['output'];
};

export type CotAutoClaimTiles = {
  __typename?: 'CotAutoClaimTiles';
  emailMessage: Scalars['String']['output'];
  footerMessage: Scalars['String']['output'];
  image: ImageBase;
  mdrMessage: Scalars['String']['output'];
  promoCodeDescription: Scalars['String']['output'];
  ribbonDescription: Scalars['String']['output'];
  ribbonTitle: Scalars['String']['output'];
};

export type Coupon = {
  __typename?: 'Coupon';
  _typeName?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  descriptionMd?: Maybe<Scalars['String']['output']>;
  loginRequired?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  nameMd?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/**  CreditCardInfoInput is used to define the credit card information of the payment */
export type CreditCardInfoInput = {
  /**  The unique identifier for the credit card in the database. */
  cardId?: InputMaybe<Scalars['String']['input']>;
  /**  The type of credit card, indicating the brand (e.g., MasterCard, Visa). */
  cardType: CardType;
  /**  The expiration date of the credit card, formatted as MM/YY. */
  expiration: Scalars['String']['input'];
  /**  A nickname for the credit card, allowing users to identify it easily. */
  nickName?: InputMaybe<Scalars['String']['input']>;
  /**  The full credit card number. */
  number?: InputMaybe<Scalars['String']['input']>;
  /**  The postal code associated with the billing address of the credit card. */
  postalCode: Scalars['String']['input'];
  /**  Indicates whether the card should be marked as the primary card in the customer profile. */
  saveAsPrimaryCard?: InputMaybe<Scalars['Boolean']['input']>;
  /**  Indicates whether the card should be saved in the customer profile for future use. */
  saveCard?: InputMaybe<Scalars['Boolean']['input']>;
  /**  The security code (CVV) for the credit card. */
  securityCode?: InputMaybe<Scalars['String']['input']>;
  /**  A token generated during card tokenization, representing the credit card securely. */
  token?: InputMaybe<Scalars['String']['input']>;
};

export type CurrentLocation = {
  __typename?: 'CurrentLocation';
  bearing?: Maybe<Scalars['Int']['output']>;
  latitude?: Maybe<Scalars['String']['output']>;
  longitude?: Maybe<Scalars['String']['output']>;
};

export type Customer = {
  __typename?: 'Customer';
  addresses?: Maybe<Array<Maybe<CustomerAddress>>>;
  age13OrOlder?: Maybe<Scalars['Boolean']['output']>;
  agreeToTermsOfUse?: Maybe<Scalars['Boolean']['output']>;
  autoAssignStoreLocation?: Maybe<AutoAssignStoreLocation>;
  customerID?: Maybe<Scalars['ID']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  emailOptIn?: Maybe<Scalars['Boolean']['output']>;
  firstName?: Maybe<Scalars['String']['output']>;
  lastName?: Maybe<Scalars['String']['output']>;
  loyalty?: Maybe<Loyalty>;
  market?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  phoneExtension?: Maybe<Scalars['String']['output']>;
  smsOptIn?: Maybe<Scalars['Boolean']['output']>;
  stJudeRoundUp?: Maybe<Scalars['Boolean']['output']>;
  vehicles?: Maybe<Array<Maybe<Vehicle>>>;
};

/**  CustomerAddress is the object that represents a customer's saved address */
export type CustomerAddress = {
  __typename?: 'CustomerAddress';
  /**  addressType is the type of the address could be house, apartment, etc */
  addressType?: Maybe<Scalars['String']['output']>;
  apartmentName?: Maybe<Scalars['String']['output']>;
  businessName?: Maybe<Scalars['String']['output']>;
  campusId?: Maybe<Scalars['String']['output']>;
  /**  city is the city of the delivery address */
  city?: Maybe<Scalars['String']['output']>;
  dormBuilding?: Maybe<Scalars['String']['output']>;
  hotelName?: Maybe<Scalars['String']['output']>;
  /**  nickname is how the customer decided to call this saved address */
  nickname?: Maybe<Scalars['String']['output']>;
  roomNumber?: Maybe<Scalars['String']['output']>;
  /**  state is the state of the delivery address */
  state?: Maybe<Scalars['String']['output']>;
  /**  storeId is the store that serves the customer's address when address type is Campus/Base */
  storeId?: Maybe<Scalars['String']['output']>;
  /**  streetAddress is the street address of the delivery address */
  streetAddress?: Maybe<Scalars['String']['output']>;
  /**  suiteApt is the suite or apartment number of the delivery address */
  suiteApt?: Maybe<Scalars['String']['output']>;
  unitNumber?: Maybe<Scalars['String']['output']>;
  /**  zipCode is the zip code of the delivery address */
  zipCode?: Maybe<Scalars['String']['output']>;
};

/**  CustomerAddressInput is the object that represents a customer's saved address */
export type CustomerAddressInput = {
  /**  addressType is the type of the address could be house, apartment, etc */
  addressType?: InputMaybe<Scalars['String']['input']>;
  /**  city is the city of the delivery address */
  city?: InputMaybe<Scalars['String']['input']>;
  /**  nickname is how the customer decided to call this saved address */
  nickname?: InputMaybe<Scalars['String']['input']>;
  /**  state is the state of the delivery address */
  state?: InputMaybe<Scalars['String']['input']>;
  /**  streetAddress is the street address of the delivery address */
  streetAddress?: InputMaybe<Scalars['String']['input']>;
  /**  suiteApt is the suite or apartment number of the delivery address */
  suiteApt?: InputMaybe<Scalars['String']['input']>;
  /**  zipCode is the zip code of the delivery address */
  zipCode?: InputMaybe<Scalars['String']['input']>;
};

export type CustomerCard = {
  __typename?: 'CustomerCard';
  accountType?: Maybe<Scalars['String']['output']>;
  billingZip?: Maybe<Scalars['String']['output']>;
  cardType: CardType;
  customerId?: Maybe<Scalars['String']['output']>;
  expirationMonth: Scalars['Int']['output'];
  expirationYear: Scalars['Int']['output'];
  id: Scalars['String']['output'];
  isDefault?: Maybe<Scalars['Boolean']['output']>;
  isExpired: Scalars['Boolean']['output'];
  lastFour: Scalars['String']['output'];
  lastUpdated?: Maybe<Scalars['String']['output']>;
  nameOnCard?: Maybe<Scalars['String']['output']>;
  nickName: Scalars['String']['output'];
  provider?: Maybe<Scalars['String']['output']>;
  timesCharged?: Maybe<Scalars['Int']['output']>;
  timesChargedIsValid?: Maybe<Scalars['Boolean']['output']>;
};

export type CustomerCards = {
  __typename?: 'CustomerCards';
  cards: Array<Maybe<CustomerCard>>;
  needPassword?: Maybe<Scalars['Boolean']['output']>;
};

export type CustomerLocation = {
  __typename?: 'CustomerLocation';
  city?: Maybe<Scalars['String']['output']>;
  state?: Maybe<Scalars['String']['output']>;
  streetAddress?: Maybe<Scalars['String']['output']>;
  subpremise?: Maybe<Scalars['String']['output']>;
  zipCode?: Maybe<Scalars['String']['output']>;
};

export type CustomerProfileFlagControl = {
  __typename?: 'CustomerProfileFlagControl';
  checkBoxLabel?: Maybe<Scalars['String']['output']>;
  stJudeRoundUp?: Maybe<Scalars['Boolean']['output']>;
};

export type DataPrivacyAuthenticationInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  market: Scalars['String']['input'];
  phone?: InputMaybe<Scalars['String']['input']>;
};

export type DataPrivacyAuthenticationResponse = {
  __typename?: 'DataPrivacyAuthenticationResponse';
  requestId?: Maybe<Scalars['ID']['output']>;
};

export type DataSharingOptOutInput = {
  channel: Scalars['String']['input'];
  email: Scalars['String']['input'];
};

export type Deal = {
  __typename?: 'Deal';
  action: DealAction;
  actionId?: Maybe<Scalars['String']['output']>;
  actionLabel?: Maybe<Scalars['String']['output']>;
  baseRedeemCoupon?: Maybe<Scalars['Boolean']['output']>;
  callout: Scalars['String']['output'];
  calloutInProgress: Scalars['String']['output'];
  cartDealValidation?: Maybe<ValidationResult>;
  categoryDisclaimer?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  combine?: Maybe<Scalars['String']['output']>;
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  days?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  dealPopupUpsell?: Maybe<DealPopupUpsell>;
  dealSlotRedirection?: Maybe<DealRedirection>;
  dealType: DealType;
  description?: Maybe<Scalars['String']['output']>;
  detailImage: BackgroundImage;
  detailImageBase: ImageBase;
  disclaimer?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['String']['output']>;
  eachTag?: Maybe<Scalars['String']['output']>;
  effectiveAt?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  effectiveOn?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  endDate?: Maybe<Scalars['String']['output']>;
  expiresAt?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  expiresOn?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  featuredWeight?: Maybe<Scalars['Int']['output']>;
  hasSlots: Scalars['Boolean']['output'];
  hasUsage?: Maybe<Scalars['Boolean']['output']>;
  imageAccessibilityText?: Maybe<Scalars['String']['output']>;
  imageCode?: Maybe<Scalars['String']['output']>;
  isPCCustom?: Maybe<Scalars['Boolean']['output']>;
  largeTileImage?: Maybe<BackgroundImage>;
  legalCopy?: Maybe<Scalars['String']['output']>;
  legalDescription?: Maybe<Scalars['String']['output']>;
  local: Scalars['Boolean']['output'];
  lockup?: Maybe<Lockup>;
  longDescription?: Maybe<Scalars['String']['output']>;
  loyaltyPoints?: Maybe<Scalars['Int']['output']>;
  ltyRedemptionMenu?: Maybe<Scalars['Boolean']['output']>;
  minimumCustomerAmount?: Maybe<Scalars['Float']['output']>;
  multiSame?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  national: Scalars['Boolean']['output'];
  noFutureOrder?: Maybe<Scalars['Boolean']['output']>;
  noManualEntryByUser?: Maybe<Scalars['Boolean']['output']>;
  price?: Maybe<Price>;
  priceInfo?: Maybe<Scalars['String']['output']>;
  productGroups: Array<Maybe<DealProductGroup>>;
  ribbon?: Maybe<Scalars['String']['output']>;
  ribbonAltText?: Maybe<Scalars['String']['output']>;
  ribbonImageBase?: Maybe<ImageBase>;
  shortDescription?: Maybe<Scalars['String']['output']>;
  shortDescriptionMarkdown?: Maybe<Scalars['String']['output']>;
  shouldRedirectToCategory?: Maybe<Scalars['String']['output']>;
  slotCode?: Maybe<Scalars['String']['output']>;
  slots?: Maybe<Array<Maybe<DealSlot>>>;
  slotsDescription?: Maybe<Scalars['String']['output']>;
  slotsProgress: Scalars['String']['output'];
  smallMediumTileImage?: Maybe<BackgroundImage>;
  sortSeq?: Maybe<Scalars['Int']['output']>;
  sortTile?: Maybe<Scalars['Int']['output']>;
  startDate?: Maybe<Scalars['String']['output']>;
  tagDescriptionMarkdown?: Maybe<Scalars['String']['output']>;
  termsAndConditions?: Maybe<Scalars['String']['output']>;
  tileImage: BackgroundImage;
  tileImageBase: ImageBase;
  tileIndex?: Maybe<Scalars['String']['output']>;
  tileSubtitle?: Maybe<Scalars['String']['output']>;
  tileType?: Maybe<Scalars['Int']['output']>;
  uiMinimumCustomerAmount?: Maybe<Scalars['Float']['output']>;
  upsellDeals?: Maybe<Array<Maybe<UpsellDeal>>>;
  usage?: Maybe<DealUsage>;
  validServiceMethods?: Maybe<Array<Maybe<ServiceMethod>>>;
  virtualCode?: Maybe<Scalars['String']['output']>;
};

export enum DealAction {
  AddDealToCart = 'ADD_DEAL_TO_CART',
  AddItem = 'ADD_ITEM',
  CategoryList = 'CATEGORY_LIST',
  Edit = 'EDIT',
  Pdp = 'PDP',
  ProductList = 'PRODUCT_LIST'
}

export type DealCampaigns = {
  __typename?: 'DealCampaigns';
  component?: Maybe<Scalars['String']['output']>;
  endDate?: Maybe<Scalars['String']['output']>;
  fridayEndTime?: Maybe<Scalars['String']['output']>;
  fridayStartTime?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  mondayEndTime?: Maybe<Scalars['String']['output']>;
  mondayStartTime?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  saturdayEndTime?: Maybe<Scalars['String']['output']>;
  saturdayStartTime?: Maybe<Scalars['String']['output']>;
  startDate?: Maybe<Scalars['String']['output']>;
  sundayEndTime?: Maybe<Scalars['String']['output']>;
  sundayStartTime?: Maybe<Scalars['String']['output']>;
  thursdayEndTime?: Maybe<Scalars['String']['output']>;
  thursdayStartTime?: Maybe<Scalars['String']['output']>;
  tiles?: Maybe<Array<Maybe<DealTiles>>>;
  tuesdayEndTime?: Maybe<Scalars['String']['output']>;
  tuesdayStartTime?: Maybe<Scalars['String']['output']>;
  wednesdayEndTime?: Maybe<Scalars['String']['output']>;
  wednesdayStartTime?: Maybe<Scalars['String']['output']>;
};

/**  DealCartInput is used to add a deal to the cart */
export type DealCartInput = {
  /**  cartId is the cart that the deal will be added */
  cartId: Scalars['String']['input'];
  /**  dealCode is the code of the deal */
  dealCode?: InputMaybe<Scalars['String']['input']>;
  /**  storeId is the store of the cart */
  storeId: Scalars['String']['input'];
  upsells?: InputMaybe<Array<InputMaybe<BundleInput>>>;
};

/**  DealCoupon is the object that represents the coupon of the cart */
export type DealCoupon = {
  __typename?: 'DealCoupon';
  /**  code of the deal */
  code: Scalars['String']['output'];
  /**  fulfillment of the deal */
  fulfillment?: Maybe<DealFulfillment>;
  /**  id of the deal */
  id: Scalars['String']['output'];
};

/**  dealFilterInput is used to add an deal with the product if valid */
export type DealFilterInput = {
  /**  dealCode is the code of the deal */
  dealCode: Scalars['String']['input'];
  /**  slotCode is the code of the slot */
  slotCode: Scalars['String']['input'];
};

/**  DealFulfillment is the object that represents components of the fulfillment deal */
export type DealFulfillment = {
  __typename?: 'DealFulfillment';
  components?: Maybe<Array<Maybe<DealFulfillmentComponent>>>;
};

/**  DealFulfillmentComponent is the object that represents if an deals is fulfilled or not */
export type DealFulfillmentComponent = {
  __typename?: 'DealFulfillmentComponent';
  /**  fulfilled is a boolean that defines if the deal is fulfilled */
  fulfilled?: Maybe<Scalars['Boolean']['output']>;
  /**  prompt of the deal fulfillment */
  prompt?: Maybe<Scalars['String']['output']>;
  /**  sort of the deal fulfillment */
  sort?: Maybe<Scalars['Int']['output']>;
};

export type DealHeader = {
  __typename?: 'DealHeader';
  bundle: Scalars['Boolean']['output'];
  code: Scalars['String']['output'];
  combine?: Maybe<Scalars['String']['output']>;
  days?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  description?: Maybe<Scalars['String']['output']>;
  eachTag?: Maybe<Scalars['String']['output']>;
  effectiveAt?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  effectiveOn?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  expiresAt?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  imageCode?: Maybe<Scalars['String']['output']>;
  local: Scalars['Boolean']['output'];
  name: Scalars['String']['output'];
  price?: Maybe<Scalars['String']['output']>;
  priceInfo?: Maybe<Scalars['String']['output']>;
  sortSeq?: Maybe<Scalars['Int']['output']>;
  sortTile?: Maybe<Scalars['Int']['output']>;
  validServiceMethods?: Maybe<Array<Maybe<ServiceMethod>>>;
  virtualCode?: Maybe<Scalars['String']['output']>;
  wholeCart?: Maybe<Scalars['Boolean']['output']>;
};

export type DealInput = {
  code: Scalars['String']['input'];
  id: Scalars['String']['input'];
  sequence?: InputMaybe<Scalars['String']['input']>;
};

export type DealPopupUpsell = {
  __typename?: 'DealPopupUpsell';
  code: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type DealProductGroup = {
  __typename?: 'DealProductGroup';
  categories: Array<Maybe<Category>>;
  code: Scalars['String']['output'];
  includedOptionQty?: Maybe<Scalars['Int']['output']>;
  matchCode: Scalars['String']['output'];
  maximumQty?: Maybe<Scalars['Int']['output']>;
  requiredQty: Scalars['Int']['output'];
};

/**  DealProductInstances is used to represent the product instances that are part of a deal in DPD */
export type DealProductInstance = {
  __typename?: 'DealProductInstance';
  /**  code of the deal */
  dealCode: Scalars['String']['output'];
  /**  indicates if the deal is draft */
  isDraftDeal?: Maybe<Scalars['Boolean']['output']>;
  /**  product instances that are part of the deal */
  productInstanceIds?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type DealRedirection = {
  __typename?: 'DealRedirection';
  actionId?: Maybe<Scalars['String']['output']>;
  actionLabel?: Maybe<Scalars['String']['output']>;
  slotAction?: Maybe<DealSlotAction>;
  slotCode: Scalars['String']['output'];
};

export type DealSlot = {
  __typename?: 'DealSlot';
  action?: Maybe<DealSlotAction>;
  actionId?: Maybe<Scalars['String']['output']>;
  actionLabel?: Maybe<Scalars['String']['output']>;
  callout?: Maybe<Scalars['String']['output']>;
  canEdit: Scalars['Boolean']['output'];
  canRemove: Scalars['Boolean']['output'];
  code: Scalars['String']['output'];
  disabled: Scalars['Boolean']['output'];
  productCategory?: Maybe<Scalars['String']['output']>;
  selectedProduct?: Maybe<CartProduct>;
};

export enum DealSlotAction {
  CategoryList = 'CATEGORY_LIST',
  Edit = 'EDIT',
  Pdp = 'PDP',
  ProductList = 'PRODUCT_LIST',
  UpsellDeal = 'UPSELL_DEAL'
}

export type DealTiles = {
  __typename?: 'DealTiles';
  collection?: Maybe<Scalars['String']['output']>;
  item?: Maybe<DealTilesItem>;
  sort?: Maybe<Scalars['Int']['output']>;
};

export type DealTilesItem = {
  __typename?: 'DealTilesItem';
  action: DealAction;
  actionId?: Maybe<Scalars['String']['output']>;
  actionLabel?: Maybe<Scalars['String']['output']>;
  baseRedeemCoupon?: Maybe<Scalars['Boolean']['output']>;
  callout: Scalars['String']['output'];
  calloutInProgress: Scalars['String']['output'];
  categoryDisclaimer?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  combine?: Maybe<Scalars['String']['output']>;
  days?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  description?: Maybe<Scalars['String']['output']>;
  detailImage: BackgroundImage;
  detailImageBase: ImageBase;
  disclaimer?: Maybe<Scalars['String']['output']>;
  discount?: Maybe<Scalars['String']['output']>;
  eachTag?: Maybe<Scalars['String']['output']>;
  effectiveAt?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  endDate?: Maybe<Scalars['String']['output']>;
  expiresAt?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  featuredWeight?: Maybe<Scalars['Int']['output']>;
  hasSlots: Scalars['Boolean']['output'];
  hasUsage?: Maybe<Scalars['Boolean']['output']>;
  id: Scalars['ID']['output'];
  imageCode?: Maybe<Scalars['String']['output']>;
  largeTileImage?: Maybe<BackgroundImage>;
  legalCopy?: Maybe<Scalars['String']['output']>;
  legalDescription?: Maybe<Scalars['String']['output']>;
  longDescription?: Maybe<Scalars['String']['output']>;
  loyaltyPoints?: Maybe<Scalars['Int']['output']>;
  ltyRedemptionMenu?: Maybe<Scalars['Boolean']['output']>;
  multiSame?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  national: Scalars['Boolean']['output'];
  noFutureOrder?: Maybe<Scalars['Boolean']['output']>;
  price?: Maybe<Scalars['String']['output']>;
  priceInfo?: Maybe<Scalars['String']['output']>;
  productGroups: Array<Maybe<DealProductGroup>>;
  ribbon?: Maybe<Scalars['String']['output']>;
  ribbonImageBase?: Maybe<ImageBase>;
  shortDescription?: Maybe<Scalars['String']['output']>;
  slotCode?: Maybe<Scalars['String']['output']>;
  slots?: Maybe<Array<Maybe<DealSlot>>>;
  slotsDescription?: Maybe<Scalars['String']['output']>;
  slotsProgress: Scalars['String']['output'];
  smallMediumTileImage?: Maybe<BackgroundImage>;
  startDate?: Maybe<Scalars['String']['output']>;
  termsAndConditions?: Maybe<Scalars['String']['output']>;
  tileImage: BackgroundImage;
  tileImageBase: ImageBase;
  tileIndex?: Maybe<Scalars['String']['output']>;
  tileName?: Maybe<Scalars['String']['output']>;
  translations?: Maybe<Array<Maybe<CampaignTranslation>>>;
  uiMinimumCustomerAmount?: Maybe<Scalars['Float']['output']>;
  validServiceMethods?: Maybe<Array<Maybe<ServiceMethod>>>;
  virtualCode?: Maybe<Scalars['String']['output']>;
};

export enum DealType {
  Loyalty = 'LOYALTY',
  LoyaltyDeal = 'LOYALTY_DEAL',
  Regular = 'REGULAR'
}

export type DealUsage = {
  __typename?: 'DealUsage';
  customerId?: Maybe<Scalars['String']['output']>;
  customerValidationRequired?: Maybe<Scalars['Boolean']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  expiresOn?: Maybe<Scalars['String']['output']>;
  invalidated?: Maybe<Scalars['Boolean']['output']>;
  startsOn?: Maybe<Scalars['String']['output']>;
  usageCount?: Maybe<Scalars['Int']['output']>;
  usageLimit?: Maybe<Scalars['Int']['output']>;
};

/**  Delivery is the object that represents the delivery information of the cart */
export type Delivery = {
  __typename?: 'Delivery';
  /**  instructions is the delivery instructions */
  instructions?: Maybe<Scalars['String']['output']>;
  /**  isInStoreTerritory is a boolean that defines if the delivery is in the store territory */
  isInStoreTerritory?: Maybe<Scalars['Boolean']['output']>;
  /**  ldas is a map of limited delivery areas in the delivery territory of the store */
  ldas?: Maybe<Array<Maybe<Lda>>>;
  /**  location is the address of the delivery */
  location?: Maybe<Location>;
};

export type DeliveryAvailability = {
  __typename?: 'DeliveryAvailability';
  deliverToMe?: Maybe<Availability>;
  delivery?: Maybe<Availability>;
  hotspot?: Maybe<Availability>;
};

/**  DeliveryInfo is used to define the delivery information of the person */
export type DeliveryInfo = {
  /**  contactless is a boolean that defines if the delivery will be contactless */
  contactless?: InputMaybe<Scalars['Boolean']['input']>;
  /**  deliveryInstructions is the delivery instructions of the order */
  deliveryInstructions?: InputMaybe<Scalars['String']['input']>;
};

/**  DeliveryStatus is used to define the status of a delivery */
export enum DeliveryStatus {
  ApproachingDestination = 'APPROACHING_DESTINATION',
  AtTheDoor = 'AT_THE_DOOR',
  Complete = 'COMPLETE',
  Dispatched = 'DISPATCHED',
  DriverIn = 'DRIVER_IN',
  LeftStore = 'LEFT_STORE',
  OrderReceivedByApp = 'ORDER_RECEIVED_BY_APP',
  Unknown = 'UNKNOWN'
}

export type DeliveryType = {
  __typename?: 'DeliveryType';
  deliverToMe?: Maybe<Availability>;
  delivery?: Maybe<Availability>;
  hotspot?: Maybe<Availability>;
};

export type DigitalInsuranceAnswerInput = {
  code?: InputMaybe<Scalars['String']['input']>;
  comment?: InputMaybe<Scalars['String']['input']>;
};

export type DigitalInsuranceSurveyInput = {
  answers?: InputMaybe<Array<InputMaybe<DigitalInsuranceAnswerInput>>>;
  questionId?: InputMaybe<Scalars['String']['input']>;
};

export type DirectedGeoLocation = {
  __typename?: 'DirectedGeoLocation';
  bearing?: Maybe<Scalars['Int']['output']>;
  latitude?: Maybe<Scalars['String']['output']>;
  longitude?: Maybe<Scalars['String']['output']>;
};

export type DisclaimerDescription = {
  __typename?: 'DisclaimerDescription';
  descriptionMarkdown?: Maybe<Scalars['String']['output']>;
  disclaimerIcon?: Maybe<DisclaimerIcon>;
  id?: Maybe<Scalars['String']['output']>;
};

export type DisclaimerIcon = {
  __typename?: 'DisclaimerIcon';
  alt?: Maybe<Scalars['String']['output']>;
  describedby?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
};

export type DisplayGroup = {
  __typename?: 'DisplayGroup';
  displayName?: Maybe<Scalars['String']['output']>;
  toppings?: Maybe<Array<Maybe<ToppingBuilder>>>;
  type?: Maybe<DisplayGroupType>;
};

export enum DisplayGroupType {
  Multiple = 'MULTIPLE',
  Single = 'SINGLE'
}

export enum DisplaySideType {
  Multiple = 'MULTIPLE',
  Single = 'SINGLE'
}

export type DraftDeal = {
  __typename?: 'DraftDeal';
  dealCode?: Maybe<Scalars['String']['output']>;
  hasDraftDeal?: Maybe<Scalars['Boolean']['output']>;
  isDealAddedToCart?: Maybe<Scalars['Boolean']['output']>;
  message?: Maybe<ValidationMessage>;
};

export type EmailOffer = {
  __typename?: 'EmailOffer';
  status?: Maybe<Scalars['Int']['output']>;
  statusItems?: Maybe<Array<Maybe<StatusItemEmailOffer>>>;
  type?: Maybe<Scalars['String']['output']>;
};

export type EmergencyEligibility = {
  __typename?: 'EmergencyEligibility';
  code?: Maybe<Scalars['String']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  isEligible?: Maybe<Scalars['Boolean']['output']>;
  isProfiledCustomer?: Maybe<Scalars['Boolean']['output']>;
};

export type Employee = {
  __typename?: 'Employee';
  id?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type EventHistory = {
  __typename?: 'EventHistory';
  event?: Maybe<Scalars['String']['output']>;
  timeStamps?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type ExtendedCartOptInInput = {
  cartId: Scalars['String']['input'];
  optedIn: Scalars['Boolean']['input'];
  storeId: Scalars['String']['input'];
  type: CartOptInType;
};

export type Faq = {
  __typename?: 'FAQ';
  answer: Answer;
  question: Scalars['String']['output'];
};

export type GeoLocation = {
  __typename?: 'GeoLocation';
  latitude?: Maybe<Scalars['String']['output']>;
  longitude?: Maybe<Scalars['String']['output']>;
};

export type GetRatingQuestionsResponse = {
  __typename?: 'GetRatingQuestionsResponse';
  comment?: Maybe<Comment>;
  questions?: Maybe<Array<Maybe<Question>>>;
  status?: Maybe<Scalars['String']['output']>;
};

export type GiftCard = {
  __typename?: 'GiftCard';
  balance: Scalars['Float']['output'];
  number: Scalars['String']['output'];
  pin: Scalars['String']['output'];
  status: Scalars['String']['output'];
};

export type GiftCardBalance = {
  __typename?: 'GiftCardBalance';
  giftCards?: Maybe<Array<GiftCard>>;
  status: Scalars['String']['output'];
};

export type GiftCardBalanceApplySuggestion = {
  __typename?: 'GiftCardBalanceApplySuggestion';
  /**  The amount of the gift card that will be applied to the cart */
  amountApplied: Scalars['Float']['output'];
  /**  The original balance of the gift card */
  balance: Scalars['Float']['output'];
  /**  The gift card number */
  number: Scalars['String']['output'];
  /**  The gift card pin */
  pin: Scalars['String']['output'];
  /**  The remaining balance that will be left on the gift card after applying */
  remainingBalance: Scalars['Float']['output'];
};

export type GiftCardBalanceApplySuggestionInput = {
  /**  The cart balance due */
  cartBalanceDue: Scalars['Float']['input'];
  /**  The list of gift cards that will be applied to the cart */
  giftCards: Array<GiftCardBalanceInput>;
};

export type GiftCardBalanceApplySuggestionOutput = {
  __typename?: 'GiftCardBalanceApplySuggestionOutput';
  /**  The gift cards that will be applied to the cart */
  giftCards: Array<GiftCardBalanceApplySuggestion>;
  /**  The original cart balance due before applying the gift card */
  originalCartBalanceDue: Scalars['Float']['output'];
  /**  The remaining cart balance due after applying the gift card */
  remainingCartBalanceDue: Scalars['Float']['output'];
};

export type GiftCardBalanceInput = {
  /**  The gift card balance */
  balance: Scalars['Float']['input'];
  /**  The gift card number */
  number: Scalars['String']['input'];
  /**  The gift card pin */
  pin: Scalars['String']['input'];
};

/**  GiftCardInfoInput is used to define the gift card information of the payment */
export type GiftCardInfoInput = {
  /**  cardNumber is the number of the gift card */
  number: Scalars['String']['input'];
  /**  securityCode is the security code of the gift card */
  securityCode: Scalars['String']['input'];
};

export type GiftCardInput = {
  number: Scalars['String']['input'];
  pin: Scalars['String']['input'];
};

export type GiftCardInquiryInput = {
  gRecaptchaResponse?: InputMaybe<Scalars['String']['input']>;
  giftCards?: InputMaybe<Array<GiftCardInput>>;
};

export type Header = {
  __typename?: 'Header';
  key?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export type HolidaysSchedule = {
  __typename?: 'HolidaysSchedule';
  holidayDate: Scalars['String']['output'];
  hours: Array<Maybe<HoursRange>>;
};

export type HoursRange = {
  __typename?: 'HoursRange';
  closeTime: Scalars['String']['output'];
  openTime: Scalars['String']['output'];
};

export type Image = {
  __typename?: 'Image';
  description: Scalars['String']['output'];
  src: Scalars['String']['output'];
  srcSet: Scalars['String']['output'];
};

export type ImageBase = {
  __typename?: 'ImageBase';
  altText?: Maybe<Scalars['String']['output']>;
  focalPointX?: Maybe<Scalars['Int']['output']>;
  focalPointY?: Maybe<Scalars['Int']['output']>;
  url?: Maybe<Scalars['String']['output']>;
};

export type ImageConfig = {
  __typename?: 'ImageConfig';
  height?: Maybe<Scalars['Float']['output']>;
  lockup?: Maybe<LockupImageConfig>;
  src?: Maybe<Scalars['String']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
  x?: Maybe<Scalars['Float']['output']>;
  y?: Maybe<Scalars['Float']['output']>;
};

/**  IngredientPart is the object that represents the ingredient of the part */
export type IngredientPart = {
  __typename?: 'IngredientPart';
  /**  code is the code of the ingredient */
  code: Scalars['String']['output'];
  /**  translated name of the ingredient */
  name?: Maybe<Scalars['String']['output']>;
  /**  portionQuantity is the portion quantity of the ingredient */
  portionQuantity: PortionQuantity;
};

export type IngredientPartInput = {
  code: Scalars['String']['input'];
  portionQuantity: PortionQuantity;
};

export type InlineUpsell = {
  __typename?: 'InlineUpsell';
  actionDetails?: Maybe<InlineUpsellActionDetails>;
  dealCode?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  messageKey?: Maybe<Scalars['String']['output']>;
  priceInfo?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['String']['output']>;
  upsellType?: Maybe<InlineUpsellType>;
};

export type InlineUpsellActionDetails = {
  __typename?: 'InlineUpsellActionDetails';
  dealAction?: Maybe<InlineUpsellDealAction>;
  productAction?: Maybe<InlineUpsellProductAction>;
};

export type InlineUpsellActionDetailsInput = {
  dealAction?: InputMaybe<InlineUpsellDealActionInput>;
  productAction: InlineUpsellProductActionInput;
  upsellType: InlineUpsellType;
};

export type InlineUpsellDealAction = {
  __typename?: 'InlineUpsellDealAction';
  action?: Maybe<Action>;
  dealCode?: Maybe<Scalars['String']['output']>;
  newDealCode?: Maybe<Scalars['String']['output']>;
};

export type InlineUpsellDealActionInput = {
  action: Action;
  dealCode?: InputMaybe<Scalars['String']['input']>;
  newDealCode: Scalars['String']['input'];
};

export type InlineUpsellProductAction = {
  __typename?: 'InlineUpsellProductAction';
  action?: Maybe<Action>;
  name?: Maybe<Scalars['String']['output']>;
  newProductSku?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['String']['output']>;
};

export type InlineUpsellProductActionInput = {
  action: Action;
  newProductSku: Scalars['String']['input'];
  productId?: InputMaybe<Scalars['String']['input']>;
};

export enum InlineUpsellType {
  LineItem = 'LINE_ITEM',
  Loyalty = 'LOYALTY',
  MixAndMatch = 'MIX_AND_MATCH',
  Size = 'SIZE',
  WeekLongCarryout = 'WEEK_LONG_CARRYOUT'
}

export enum Intent {
  Checkout = 'CHECKOUT',
  Payment = 'PAYMENT'
}

export type IntervalAvailability = {
  __typename?: 'IntervalAvailability';
  carryout?: Maybe<CarryoutAvailability>;
  delivery?: Maybe<DeliveryAvailability>;
  isStoreHoliday?: Maybe<Scalars['Boolean']['output']>;
  startTime?: Maybe<Scalars['String']['output']>;
};

export type Item = {
  __typename?: 'Item';
  id: Scalars['String']['output'];
  label: Scalars['String']['output'];
};

export type ItemSummary = {
  __typename?: 'ItemSummary';
  disclaimerIcons?: Maybe<Array<Maybe<DisclaimerIcon>>>;
  items: Array<Maybe<Scalars['String']['output']>>;
  name: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
  sideOption?: Maybe<Array<Maybe<ItemSummarySideOption>>>;
};

export type ItemSummarySideOption = {
  __typename?: 'ItemSummarySideOption';
  name?: Maybe<Scalars['String']['output']>;
  quantity: Scalars['Int']['output'];
};

/**  Lda is the object that represents the limited delivery areas */
export type Lda = {
  __typename?: 'Lda';
  /**  key is the key of the lda */
  key?: Maybe<Scalars['String']['output']>;
  /**  value is the value of the lda */
  value?: Maybe<CartDeliveryLdas>;
};

export type LegalAndDisclosure = {
  __typename?: 'LegalAndDisclosure';
  content?: Maybe<Scalars['String']['output']>;
  position?: Maybe<Scalars['Int']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

/**  LeviedSurcharge is the object that represents the surcharge of the cart */
export type LeviedSurcharge = {
  __typename?: 'LeviedSurcharge';
  /**  code is the code of the surcharge */
  code?: Maybe<Scalars['String']['output']>;
  /**  price is the price of the surcharge */
  price?: Maybe<Scalars['Float']['output']>;
  /**  taxes are the taxes of the surcharge */
  taxes?: Maybe<SurchargeLevies>;
};

export type LeviedSurchargeInput = {
  code?: InputMaybe<Scalars['String']['input']>;
  price?: InputMaybe<Scalars['Float']['input']>;
  taxes?: InputMaybe<SurchargeLeviesInput>;
};

export type LevyEntity = {
  __typename?: 'LevyEntity';
  code: Scalars['String']['output'];
  exempt: Scalars['Float']['output'];
  fee: Scalars['Float']['output'];
};

export type LevyEntityInput = {
  code: Scalars['String']['input'];
  exempt: Scalars['Float']['input'];
  fee: Scalars['Float']['input'];
};

/**  Location is the object that holds address information */
export type Location = {
  __typename?: 'Location';
  address?: Maybe<LocationAddress>;
};

/**  LocationAddress is the object that represents the address of the delivery */
export type LocationAddress = {
  __typename?: 'LocationAddress';
  /**  addressType is the type of the address could be house, apartment, etc */
  addressType?: Maybe<Scalars['String']['output']>;
  apartmentName?: Maybe<Scalars['String']['output']>;
  businessName?: Maybe<Scalars['String']['output']>;
  campusId?: Maybe<Scalars['String']['output']>;
  /**  city is the city of the delivery address */
  city?: Maybe<Scalars['String']['output']>;
  dormBuilding?: Maybe<Scalars['String']['output']>;
  hotelName?: Maybe<Scalars['String']['output']>;
  roomNumber?: Maybe<Scalars['String']['output']>;
  /**  state is the state of the delivery address */
  state?: Maybe<Scalars['String']['output']>;
  /**  streetAddress is the street address of the delivery address */
  streetAddress?: Maybe<Scalars['String']['output']>;
  /**  suiteApt is the suite or apartment number of the delivery address */
  suiteApt?: Maybe<Scalars['String']['output']>;
  unitNumber?: Maybe<Scalars['String']['output']>;
  /**  zipCode is the zip code of the delivery address */
  zipCode?: Maybe<Scalars['String']['output']>;
};

/**  LocationInput is used to define the delivery address */
export type LocationInput = {
  /**  addressType is the type of the address could be house, apartment, etc */
  addressType: Scalars['String']['input'];
  apartmentName?: InputMaybe<Scalars['String']['input']>;
  businessName?: InputMaybe<Scalars['String']['input']>;
  campusId?: InputMaybe<Scalars['String']['input']>;
  /**  city is the city of the delivery address */
  city: Scalars['String']['input'];
  dormBuilding?: InputMaybe<Scalars['String']['input']>;
  hotelName?: InputMaybe<Scalars['String']['input']>;
  roomNumber?: InputMaybe<Scalars['String']['input']>;
  /**  state is the state of the delivery address */
  state: Scalars['String']['input'];
  /**  streetAddress is the street address of the delivery address */
  streetAddress: Scalars['String']['input'];
  /**  suiteApt is the suite or apartment number of the delivery address */
  suiteApt?: InputMaybe<Scalars['String']['input']>;
  unitNumber?: InputMaybe<Scalars['String']['input']>;
  /**  zipCode is the zip code of the delivery address */
  zipCode: Scalars['String']['input'];
};

export type Lockup = {
  __typename?: 'Lockup';
  altText?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  descriptionMarkdown?: Maybe<Scalars['String']['output']>;
  horizontal?: Maybe<Scalars['String']['output']>;
  main?: Maybe<Scalars['String']['output']>;
  vertical?: Maybe<Scalars['String']['output']>;
};

export type LockupImageConfig = {
  __typename?: 'LockupImageConfig';
  src?: Maybe<Scalars['String']['output']>;
  width?: Maybe<Scalars['Float']['output']>;
  x?: Maybe<Scalars['Float']['output']>;
  y?: Maybe<Scalars['Float']['output']>;
};

export type Login = {
  __typename?: 'Login';
  customer?: Maybe<Customer>;
};

export type LoginInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
  rememberMe?: InputMaybe<Scalars['Boolean']['input']>;
};

export type LoginOneTimeCodeInput = {
  email: Scalars['String']['input'];
  oneTimeCode: Scalars['String']['input'];
  rememberMe?: InputMaybe<Scalars['Boolean']['input']>;
  type?: InputMaybe<SendType>;
};

export enum LoginStatus {
  Fail = 'FAIL',
  Skip = 'SKIP',
  Success = 'SUCCESS'
}

export type Loyalty = {
  __typename?: 'Loyalty';
  accountStatus?: Maybe<AccountStatus>;
  basePointExpirationDate?: Maybe<Scalars['String']['output']>;
  cart?: Maybe<LoyaltyCart>;
  claimedPoints?: Maybe<ClaimedPoints>;
  command?: Maybe<LoyaltyCommand>;
  congratsText?: Maybe<Scalars['String']['output']>;
  enrollDate?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  pendingPointBalance?: Maybe<Scalars['Int']['output']>;
  sentence?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  vestedPointBalance?: Maybe<Scalars['Int']['output']>;
};

export type LoyaltyAvailabilityCounters = {
  __typename?: 'LoyaltyAvailabilityCounters';
  myDealsCounter?: Maybe<Scalars['Int']['output']>;
  rewardsCounter?: Maybe<Scalars['Int']['output']>;
  totalCounter?: Maybe<Scalars['Int']['output']>;
};

export type LoyaltyCart = {
  __typename?: 'LoyaltyCart';
  description?: Maybe<Scalars['String']['output']>;
  product?: Maybe<LoyaltyCartProduct>;
  title?: Maybe<Scalars['String']['output']>;
};

export type LoyaltyCartProduct = {
  __typename?: 'LoyaltyCartProduct';
  code?: Maybe<Scalars['String']['output']>;
  heroType?: Maybe<Scalars['String']['output']>;
  imageBase?: Maybe<ImageBase>;
  name?: Maybe<Scalars['String']['output']>;
  points?: Maybe<Scalars['String']['output']>;
  tileType?: Maybe<Scalars['String']['output']>;
  variant?: Maybe<Scalars['String']['output']>;
};

export enum LoyaltyCommand {
  Enroll = 'ENROLL',
  Update = 'UPDATE'
}

export type LoyaltyDeal = {
  __typename?: 'LoyaltyDeal';
  _typeName?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  descriptionMd?: Maybe<Scalars['String']['output']>;
  loginRequired?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  nameMd?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type LoyaltyInput = {
  accountStatus?: InputMaybe<AccountStatus>;
  command?: InputMaybe<LoyaltyCommand>;
};

export type LoyaltyNextStep = {
  __typename?: 'LoyaltyNextStep';
  action?: Maybe<DealAction>;
  actionId?: Maybe<Scalars['String']['output']>;
  actionLabel?: Maybe<Scalars['String']['output']>;
  callout?: Maybe<Scalars['String']['output']>;
  calloutInProgress?: Maybe<Scalars['String']['output']>;
  couponCode?: Maybe<Scalars['String']['output']>;
  hasEligibleItem?: Maybe<Scalars['Boolean']['output']>;
  hasPoints?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  slotCode?: Maybe<Scalars['String']['output']>;
};

export type LoyaltyRecoveryOrder = {
  __typename?: 'LoyaltyRecoveryOrder';
  code?: Maybe<Scalars['String']['output']>;
  /**  @deprecated(reason: "Use deals field instead"), this coupons field will be removed after FE changes */
  coupons?: Maybe<Array<Maybe<Coupon>>>;
  deals?: Maybe<Array<Maybe<LoyaltyDeal>>>;
  emailAddress?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  phoneExtension?: Maybe<Scalars['String']['output']>;
  phoneVerified?: Maybe<Scalars['Boolean']['output']>;
  storeId?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

export type LoyaltyRewards = {
  __typename?: 'LoyaltyRewards';
  collapsed?: Maybe<Scalars['Boolean']['output']>;
  language?: Maybe<Scalars['String']['output']>;
  market?: Maybe<Scalars['String']['output']>;
  rewardGroups?: Maybe<Array<Maybe<RewardGroups>>>;
};

export type MdrFaq = {
  __typename?: 'MDRFaq';
  faqs?: Maybe<Array<Maybe<Faq>>>;
  programDetails?: Maybe<Array<Maybe<ProgramDetail>>>;
};

export type MenuOptionBuilder = {
  __typename?: 'MenuOptionBuilder';
  description?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<CategoryTags>;
  value?: Maybe<Scalars['String']['output']>;
};

export type MenuOptionGroupBuilder = {
  __typename?: 'MenuOptionGroupBuilder';
  description?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  scroll?: Maybe<Scalars['Boolean']['output']>;
  values?: Maybe<Array<Maybe<MenuOptionBuilder>>>;
  wide?: Maybe<Scalars['Boolean']['output']>;
};

export type MinMax = {
  __typename?: 'MinMax';
  max?: Maybe<Scalars['Int']['output']>;
  min?: Maybe<Scalars['Int']['output']>;
};

export type Mutation = {
  __typename?: 'Mutation';
  /**  add the coupon with the product to the cart */
  addCouponToCart?: Maybe<AddedDeal>;
  /**  add a deal to the cart based on the list of deal code */
  addDeal?: Maybe<Scalars['Boolean']['output']>;
  /**  add a deal to the cart based on the list of deal code */
  addDealToCart?: Maybe<AddedDeal>;
  addLoyaltyPBBUpsellToCart?: Maybe<Scalars['Boolean']['output']>;
  addPreviousPizzaProductBuilderToCartMenu?: Maybe<Scalars['Boolean']['output']>;
  /**  add a product to the cart based on the productCode */
  addProductBuilder?: Maybe<Scalars['Boolean']['output']>;
  /**  Add St Jude Round Up to Cart, optionally set */
  addStJudeRoundUpToCartUpdateProfile?: Maybe<AddStJudeRoundUpToCartUpdateProfileResponse>;
  addStJudeVariantToCart?: Maybe<Scalars['Boolean']['output']>;
  applyUpsell?: Maybe<Scalars['Boolean']['output']>;
  authenticateDataPrivacyRequest?: Maybe<DataPrivacyAuthenticationResponse>;
  /**
   *  add round up to cart if profiled user has stJudeRoundUp enabled
   *  or return prompt for stJudeRoundUp if not profiled user or not enabled
   */
  autoAddOrPromptForStJudeRoundUpAtCheckout?: Maybe<AutoAddStJudeRoundUpResponse>;
  checkDraftDeal?: Maybe<DraftDeal>;
  checkVerificationCode?: Maybe<Scalars['Boolean']['output']>;
  claimBounceBackOffer?: Maybe<BounceBackOfferClaim>;
  claimLoyaltyRecoveryOffer?: Maybe<Scalars['Boolean']['output']>;
  claimOffer?: Maybe<ClaimOffer>;
  clearDraftDeals?: Maybe<Scalars['Boolean']['output']>;
  confirmEmail?: Maybe<Scalars['Boolean']['output']>;
  /**  create a new cart based on the cartInput */
  createCart?: Maybe<Cart>;
  /**  create a new cart if the store has changed, return the same if not */
  createCartBasedOnStoreChange?: Maybe<Cart>;
  deleteCard?: Maybe<Scalars['Boolean']['output']>;
  login?: Maybe<Login>;
  loginOneTimeCode?: Maybe<Login>;
  loginRefreshToken?: Maybe<Login>;
  /**  notifyStore when user it's in the store or going though pickup window */
  notifyStore?: Maybe<Scalars['Boolean']['output']>;
  /**  notifyStore when user it's in the store or going though pickup window */
  notifyStoreV2?: Maybe<Scalars['Boolean']['output']>;
  optInOffers?: Maybe<OptInOffers>;
  optOutDataSharing?: Maybe<Scalars['Boolean']['output']>;
  /**  place an order based on the placeOrderInput */
  placeOrder?: Maybe<PlaceOrder>;
  /**  add a deal with product to the cart */
  quickAddCouponToCart?: Maybe<AddedDeal>;
  quickAddCustomProduct?: Maybe<Scalars['Boolean']['output']>;
  /**  quickAddProductMenu is used to add a product to the cart with a productCode, quantity and deal filter */
  quickAddProductMenu?: Maybe<Scalars['Boolean']['output']>;
  quickAddProducts?: Maybe<Scalars['Boolean']['output']>;
  refreshToken?: Maybe<Login>;
  removeConflictingDealsFromCart?: Maybe<Scalars['Boolean']['output']>;
  /**  remove a deal of the cart based on the deal code */
  removeDeal?: Maybe<Scalars['Boolean']['output']>;
  /**  remove a product of the cart based on the productInstanceId */
  removeProductFromCart?: Maybe<Scalars['Boolean']['output']>;
  requestOneTimeCode?: Maybe<Scalars['Boolean']['output']>;
  requestVerificationCode?: Maybe<Scalars['Boolean']['output']>;
  resetPassword?: Maybe<Scalars['Boolean']['output']>;
  saveCustomerAddress?: Maybe<Scalars['Boolean']['output']>;
  sendCartSourceEvent?: Maybe<Scalars['Boolean']['output']>;
  sendResetPasswordLink?: Maybe<Scalars['Boolean']['output']>;
  sendVerificationCode?: Maybe<Scalars['Boolean']['output']>;
  signup?: Maybe<Signup>;
  /** @deprecated to be removed when clients start calling signup and login separately */
  signupAndLogin?: Maybe<SignupAndLogin>;
  submitRatingAnswer?: Maybe<Scalars['Boolean']['output']>;
  updateCard?: Maybe<CustomerCard>;
  updateCartBundle?: Maybe<Scalars['Boolean']['output']>;
  /**  update the delivery instructions of the cart */
  updateCartDelivery: Cart;
  updateCartOptIn?: Maybe<Scalars['Boolean']['output']>;
  updateCartOptInV2?: Maybe<Scalars['Boolean']['output']>;
  updateCartProduct?: Maybe<Scalars['Boolean']['output']>;
  /**  update the service method of the cart */
  updateCartServiceMethod: Cart;
  updateContactInfo?: Maybe<Customer>;
  updateCustomerStJudeRoundUp?: Maybe<Scalars['Boolean']['output']>;
  /**  update the quantity of the product to the quantity passed in parameter based on the productInstanceId */
  updateProductQuantity?: Maybe<Scalars['Boolean']['output']>;
  updatePushToken?: Maybe<Scalars['Boolean']['output']>;
  validateResetPasswordToken?: Maybe<Scalars['Boolean']['output']>;
  /**  validate a wallet based on the placeOrderInput */
  validateWallet?: Maybe<WalletValidationResponse>;
};


export type MutationAddCouponToCartArgs = {
  addToCartInput?: InputMaybe<AddToCartInput>;
  cartId: Scalars['String']['input'];
  couponCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationAddDealArgs = {
  dealCart?: InputMaybe<DealCartInput>;
};


export type MutationAddDealToCartArgs = {
  dealCart?: InputMaybe<DealCartInput>;
};


export type MutationAddLoyaltyPbbUpsellToCartArgs = {
  dealCart?: InputMaybe<DealCartInput>;
};


export type MutationAddPreviousPizzaProductBuilderToCartMenuArgs = {
  cartId: Scalars['String']['input'];
  dealCode?: InputMaybe<Scalars['String']['input']>;
  productKey: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationAddProductBuilderArgs = {
  addProductBuilderToCartInput: AddProductBuilderToCartInput;
};


export type MutationAddStJudeRoundUpToCartUpdateProfileArgs = {
  cartId: Scalars['String']['input'];
  setStJudeRoundUpTrueInProfile: Scalars['Boolean']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationAddStJudeVariantToCartArgs = {
  cartId: Scalars['String']['input'];
  code: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationApplyUpsellArgs = {
  actionDetailsInput: InlineUpsellActionDetailsInput;
  cartId: Scalars['String']['input'];
  locale: Scalars['String']['input'];
  market: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationAuthenticateDataPrivacyRequestArgs = {
  dataPrivacyAuthenticationInput: DataPrivacyAuthenticationInput;
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type MutationAutoAddOrPromptForStJudeRoundUpAtCheckoutArgs = {
  cartId: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationCheckDraftDealArgs = {
  autoAddFulfilledDeal?: InputMaybe<Scalars['Boolean']['input']>;
  cartId: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationCheckVerificationCodeArgs = {
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  pulseOrderGuid?: InputMaybe<Scalars['String']['input']>;
  storeOrderId?: InputMaybe<Scalars['String']['input']>;
  token?: InputMaybe<Scalars['String']['input']>;
};


export type MutationClaimBounceBackOfferArgs = {
  bounceBackOfferClaimInput: BounceBackOfferClaimInput;
};


export type MutationClaimLoyaltyRecoveryOfferArgs = {
  input: ClaimLoyaltyRecoveryOfferInput;
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type MutationClaimOfferArgs = {
  cartId: Scalars['String']['input'];
  email: Scalars['String']['input'];
  programName: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationClearDraftDealsArgs = {
  cartId: Scalars['String']['input'];
  dealCode?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationConfirmEmailArgs = {
  email: Scalars['String']['input'];
};


export type MutationCreateCartArgs = {
  cart: CartInput;
};


export type MutationCreateCartBasedOnStoreChangeArgs = {
  input: CartStoreChangeInput;
};


export type MutationDeleteCardArgs = {
  cardId: Scalars['String']['input'];
};


export type MutationLoginArgs = {
  loginInput: LoginInput;
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type MutationLoginOneTimeCodeArgs = {
  loginOneTimeCode: LoginOneTimeCodeInput;
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type MutationLoginRefreshTokenArgs = {
  refreshToken: Scalars['String']['input'];
};


export type MutationNotifyStoreArgs = {
  notifyStoreInput: NotifyStoreInput;
};


export type MutationNotifyStoreV2Args = {
  notifyStoreInputV2: NotifyStoreInputV2;
};


export type MutationOptInOffersArgs = {
  input?: InputMaybe<OptInOffersInput>;
};


export type MutationOptOutDataSharingArgs = {
  dataSharingOptOutInput: DataSharingOptOutInput;
};


export type MutationPlaceOrderArgs = {
  placeOrderInput: PlaceOrderInput;
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type MutationQuickAddCouponToCartArgs = {
  cartId: Scalars['String']['input'];
  couponCode: Scalars['String']['input'];
  productCode: Scalars['String']['input'];
  quantity?: InputMaybe<Scalars['Int']['input']>;
  slotCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationQuickAddCustomProductArgs = {
  addProductBuilderToCartInput: AddProductBuilderToCartInput;
};


export type MutationQuickAddProductMenuArgs = {
  quickAddProductMenuInput?: InputMaybe<QuickAddProductMenuInput>;
};


export type MutationQuickAddProductsArgs = {
  quickAddProductsInput?: InputMaybe<QuickAddProductsInput>;
};


export type MutationRemoveConflictingDealsFromCartArgs = {
  cartId: Scalars['String']['input'];
  dealCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationRemoveDealArgs = {
  cartId: Scalars['String']['input'];
  dealCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationRemoveProductFromCartArgs = {
  cartId: Scalars['String']['input'];
  dealCode?: InputMaybe<Scalars['String']['input']>;
  forceRemoveDeal?: InputMaybe<Scalars['Boolean']['input']>;
  productInstanceId: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationRequestOneTimeCodeArgs = {
  email: Scalars['String']['input'];
  recaptcha?: InputMaybe<Scalars['String']['input']>;
  type: SendType;
};


export type MutationRequestVerificationCodeArgs = {
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  pulseOrderGuid?: InputMaybe<Scalars['String']['input']>;
  storeOrderId?: InputMaybe<Scalars['String']['input']>;
};


export type MutationResetPasswordArgs = {
  password: Scalars['String']['input'];
  token: Scalars['String']['input'];
};


export type MutationSaveCustomerAddressArgs = {
  address: CustomerAddressInput;
};


export type MutationSendCartSourceEventArgs = {
  cartId: Scalars['String']['input'];
  input: SendCartSourceEventInput;
  storeId: Scalars['String']['input'];
};


export type MutationSendResetPasswordLinkArgs = {
  email: Scalars['String']['input'];
};


export type MutationSignupArgs = {
  input: SignupInput;
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type MutationSignupAndLoginArgs = {
  input: SignupInput;
};


export type MutationSubmitRatingAnswerArgs = {
  ratingAnswerInput: RatingAnswerInput;
};


export type MutationUpdateCardArgs = {
  cardId: Scalars['String']['input'];
  recaptcha?: InputMaybe<Scalars['String']['input']>;
  updateCardInput: UpdateCardInput;
};


export type MutationUpdateCartBundleArgs = {
  bundleProducts: Array<InputMaybe<BundleProductInput>>;
  cartId: Scalars['String']['input'];
  dealCode: Scalars['String']['input'];
  parentDealCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationUpdateCartDeliveryArgs = {
  updateCartDeliveryInput: UpdateDeliveryInput;
};


export type MutationUpdateCartOptInArgs = {
  cartId: Scalars['String']['input'];
  optedIn: Scalars['Boolean']['input'];
  storeId: Scalars['String']['input'];
  type: Scalars['String']['input'];
};


export type MutationUpdateCartOptInV2Args = {
  extendedCartOptInInput: ExtendedCartOptInInput;
};


export type MutationUpdateCartProductArgs = {
  updateCartProductInput: UpdateCartProductInput;
};


export type MutationUpdateCartServiceMethodArgs = {
  updateServiceMethodInput: UpdateServiceMethodInput;
};


export type MutationUpdateContactInfoArgs = {
  recaptcha?: InputMaybe<Scalars['String']['input']>;
  updateContactInfoInput: UpdateContactInfoInput;
};


export type MutationUpdateCustomerStJudeRoundUpArgs = {
  stJudeRoundUp: Scalars['Boolean']['input'];
};


export type MutationUpdateProductQuantityArgs = {
  cartId: Scalars['String']['input'];
  dealCode?: InputMaybe<Scalars['String']['input']>;
  forceRemoveDeal?: InputMaybe<Scalars['Boolean']['input']>;
  productInstanceId: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
  storeId: Scalars['String']['input'];
};


export type MutationUpdatePushTokenArgs = {
  pushTokenInput: PushTokenInput;
};


export type MutationValidateResetPasswordTokenArgs = {
  token: Scalars['String']['input'];
};


export type MutationValidateWalletArgs = {
  placeOrderInput: PlaceOrderInput;
};

export type NewCreditCard = {
  __typename?: 'NewCreditCard';
  cardType: CardType;
  expiration: Scalars['String']['output'];
  number: Scalars['String']['output'];
  postalCode: Scalars['String']['output'];
  securityCode: Scalars['String']['output'];
  token: Scalars['String']['output'];
};

export type NewCreditCardInput = {
  cardType: CardType;
  expiration: Scalars['String']['input'];
  number: Scalars['String']['input'];
  postalCode: Scalars['String']['input'];
  securityCode: Scalars['String']['input'];
  token: Scalars['String']['input'];
};

/**  NotifyStoreActions is the type of actions that a store can receive */
export enum NotifyStoreActions {
  DcdStillWaitingResponse = 'DCD_STILL_WAITING_RESPONSE',
  /**  Whem user it's at the store (I'M HERE) */
  DucCustomerArrived = 'DUC_CUSTOMER_ARRIVED',
  DucGeofenceCustomerArrived = 'DUC_GEOFENCE_CUSTOMER_ARRIVED',
  DucImpromptuArrived = 'DUC_IMPROMPTU_ARRIVED',
  /**  When user it's going through pickup window (I'M GOING THROUGH PICKUP WINDOW) */
  PickupWindow = 'PICKUP_WINDOW'
}

export type NotifyStoreInput = {
  alertType: NotifyStoreActions;
  cartId: Scalars['String']['input'];
  platform: Scalars['String']['input'];
  storeNumber: Scalars['String']['input'];
};

/** NofityStoreInputV2 is used to notify the store that the user is in the store or going through the pickup window */
export type NotifyStoreInputV2 = {
  actionTracker: Scalars['String']['input'];
  alertType: NotifyStoreActions;
  platform: Scalars['String']['input'];
  storeNumber: Scalars['String']['input'];
};

export type OfferDetailsModal = {
  __typename?: 'OfferDetailsModal';
  bodyMd?: Maybe<Scalars['String']['output']>;
  headingText?: Maybe<Scalars['String']['output']>;
};

export type OneTimeCodeTiles = {
  __typename?: 'OneTimeCodeTiles';
  termsAndConditionsText?: Maybe<Scalars['String']['output']>;
};

export type OptIn = {
  __typename?: 'OptIn';
  control?: Maybe<Scalars['String']['output']>;
  disclaimer?: Maybe<Scalars['String']['output']>;
  heading?: Maybe<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  no?: Maybe<Scalars['String']['output']>;
  optedIn?: Maybe<Scalars['Boolean']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  yes?: Maybe<Scalars['String']['output']>;
};

export type OptInAndOptOutInput = {
  email: Scalars['String']['input'];
  emailOptIn: Scalars['Boolean']['input'];
};

export type OptInOfferStatus = {
  __typename?: 'OptInOfferStatus';
  email?: Maybe<OptInStatus>;
  sms?: Maybe<OptInStatus>;
};

export type OptInOffers = {
  __typename?: 'OptInOffers';
  email?: Maybe<Scalars['String']['output']>;
  smsPhone?: Maybe<Scalars['String']['output']>;
  status?: Maybe<OptInOfferStatus>;
  statusItems?: Maybe<Array<Maybe<StatusItem>>>;
  type?: Maybe<OptInOffersType>;
};

export type OptInOffersAddressInput = {
  city: Scalars['String']['input'];
  state: Scalars['String']['input'];
  street: Scalars['String']['input'];
  zipCode: Scalars['String']['input'];
};

export type OptInOffersInput = {
  address?: InputMaybe<OptInOffersAddressInput>;
  email?: InputMaybe<Scalars['String']['input']>;
  sms?: InputMaybe<Scalars['String']['input']>;
  type: OptInOffersType;
};

export enum OptInOffersType {
  Both = 'BOTH',
  Email = 'EMAIL',
  Sms = 'SMS'
}

export enum OptInStatus {
  Fail = 'FAIL',
  Skip = 'SKIP',
  Success = 'SUCCESS'
}

export type OptionBuilder = {
  __typename?: 'OptionBuilder';
  description?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  imageBase?: Maybe<ImageBase>;
  isDefault?: Maybe<Scalars['Boolean']['output']>;
  isHidden?: Maybe<Scalars['Boolean']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  parts?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  portions?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  sortSeq?: Maybe<Scalars['Int']['output']>;
  sortingWeight?: Maybe<Scalars['Int']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export type OptionGroupBuilder = {
  __typename?: 'OptionGroupBuilder';
  addMore?: Maybe<Scalars['Boolean']['output']>;
  additional?: Maybe<Scalars['Boolean']['output']>;
  chargesDescription?: Maybe<Scalars['String']['output']>;
  hasParts?: Maybe<Scalars['Boolean']['output']>;
  hasPortions?: Maybe<Scalars['Boolean']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  legend?: Maybe<Scalars['String']['output']>;
  scroll?: Maybe<Scalars['Boolean']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  values?: Maybe<Array<Maybe<OptionBuilder>>>;
  wide?: Maybe<Scalars['Boolean']['output']>;
};

export type OptionInput = {
  code?: InputMaybe<Scalars['String']['input']>;
  defaultQuantity?: InputMaybe<Scalars['Int']['input']>;
  isDefaultSeasoning?: InputMaybe<Scalars['Boolean']['input']>;
  isSeasoning?: InputMaybe<Scalars['Boolean']['input']>;
  part?: InputMaybe<Part>;
  portion?: InputMaybe<PortionQuantity>;
  quantity?: InputMaybe<Scalars['Int']['input']>;
};

export type OptionSelectedBuilder = {
  __typename?: 'OptionSelectedBuilder';
  option?: Maybe<Scalars['String']['output']>;
  value?: Maybe<OptionValueSelectedBuilder>;
};

export type OptionSelectedBuilderInput = {
  option?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<OptionValueSelectedBuilderInput>;
};

export type OptionValueSelectedBuilder = {
  __typename?: 'OptionValueSelectedBuilder';
  customizations?: Maybe<Scalars['String']['output']>;
  part?: Maybe<Scalars['String']['output']>;
  portion?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export type OptionValueSelectedBuilderInput = {
  part?: InputMaybe<Scalars['String']['input']>;
  portion?: InputMaybe<Scalars['String']['input']>;
  quantity?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

/**  order is the object that represents the order */
export type Order = {
  __typename?: 'Order';
  /**  address is the address of the order */
  address?: Maybe<Address>;
  /**  the metaData returned from the order response */
  autoClaimedOffers?: Maybe<AutoClaimedOffers>;
  /**  currency is the currency of the order */
  currency?: Maybe<Scalars['String']['output']>;
  /**  emailOfferOptInOptOutStatus is the email offer opt in and opt out status that says if the person was opted in or out successfully */
  emailOfferOptInOptOutStatus?: Maybe<Array<Maybe<StatusItemEmailOffer>>>;
  estimatedReadyTime?: Maybe<EstimatedReadyTime>;
  /**  loyalty represents loyalty related to this order - each order may be eligible to claim points and those points can be attributed to the user whose email was informed on the placeOrderInput */
  loyalty?: Maybe<OrderLoyaltyInfo>;
  /**  orderId is the id of the order */
  orderId?: Maybe<Scalars['String']['output']>;
  /**  orderName is the name of the order */
  orderName?: Maybe<Scalars['String']['output']>;
  /**  payment is the payment of the order */
  payments?: Maybe<Array<Maybe<Payment>>>;
  /**  products is the products of the order */
  products?: Maybe<Array<Maybe<OrderProduct>>>;
  /**  serviceMethod is the service method of the order */
  serviceMethod?: Maybe<Scalars['String']['output']>;
  /**  sourceOrganizationURI is the source organization URI of the order */
  sourceOrganizationURI?: Maybe<Scalars['String']['output']>;
  /**  storeOrderGuid is the order guid of the order */
  storeOrderGuid?: Maybe<Scalars['String']['output']>;
  /**  storeOrderId is the store order id */
  storeOrderId?: Maybe<Scalars['String']['output']>;
  /**  systemDeliveryInstructions is the system delivery instructions */
  systemDeliveryInstructions?: Maybe<Scalars['String']['output']>;
};

export type OrderEvent = {
  __typename?: 'OrderEvent';
  description?: Maybe<Scalars['String']['output']>;
  eventAt?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type OrderLoyaltyInfo = {
  __typename?: 'OrderLoyaltyInfo';
  isEnrolled?: Maybe<Scalars['Boolean']['output']>;
  rewardedPoints?: Maybe<Scalars['Int']['output']>;
};

/**  orderProduct is the object that represents the product of the order */
export type OrderProduct = {
  __typename?: 'OrderProduct';
  /**  amount is the amount of the product */
  amount?: Maybe<Scalars['Float']['output']>;
  /**  productCode is the code of the product */
  code?: Maybe<Scalars['String']['output']>;
  /**  name is the name of the product */
  name?: Maybe<Scalars['String']['output']>;
  /**  price is the price of the product */
  price?: Maybe<Scalars['Float']['output']>;
  /**  productId is the id of the product */
  productId?: Maybe<Scalars['Int']['output']>;
  /**  quantity is the quantity of the product */
  quantity?: Maybe<Scalars['Int']['output']>;
};

export type OrderReadyTime = {
  __typename?: 'OrderReadyTime';
  lowerBound?: Maybe<Scalars['Int']['output']>;
  upperBound?: Maybe<Scalars['Int']['output']>;
};

/**  OrderSource is used to define the origin of a order */
export enum OrderSource {
  Phone = 'PHONE',
  Transfer = 'TRANSFER',
  WalkIn = 'WALK_IN',
  Web = 'WEB'
}

export type OrderStateProduct = {
  __typename?: 'OrderStateProduct';
  code?: Maybe<Scalars['String']['output']>;
  finalPrice?: Maybe<Scalars['Float']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  instructions?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  nutritionInfo?: Maybe<Scalars['String']['output']>;
  parts?: Maybe<Array<Maybe<ProductPart>>>;
  price?: Maybe<Scalars['Float']['output']>;
  priceAfterCoupons?: Maybe<Scalars['Float']['output']>;
  priceBeforeCoupons?: Maybe<Scalars['Float']['output']>;
  productCode?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['String']['output']>;
  variantName?: Maybe<Scalars['String']['output']>;
};

/**  OrderStatus is used to define the status of a order */
export enum OrderStatus {
  Abandoned = 'ABANDONED',
  ApproachingDestination = 'APPROACHING_DESTINATION',
  AtTheDoor = 'AT_THE_DOOR',
  Bad = 'BAD',
  BeingAssigned = 'BEING_ASSIGNED',
  BeingTaken = 'BEING_TAKEN',
  Complete = 'COMPLETE',
  Dispatched = 'DISPATCHED',
  DriverIn = 'DRIVER_IN',
  Future = 'FUTURE',
  Gift = 'GIFT',
  GiftCardPurchase = 'GIFT_CARD_PURCHASE',
  GiftCardVoid = 'GIFT_CARD_VOID',
  HistoricOrder = 'HISTORIC_ORDER',
  LeftStore = 'LEFT_STORE',
  Makeline = 'MAKELINE',
  OutTheDoor = 'OUT_THE_DOOR',
  Oven = 'OVEN',
  RoutingStation = 'ROUTING_STATION',
  Suspended = 'SUSPENDED',
  Void = 'VOID',
  Web = 'WEB'
}

export type OrderSummary = {
  __typename?: 'OrderSummary';
  orderNumber: Scalars['String']['output'];
  pricing: Pricing;
  products: Array<OrderStateProduct>;
  storeId: Scalars['String']['output'];
};

export type OrderTrackerAddress = {
  __typename?: 'OrderTrackerAddress';
  addressLine1?: Maybe<Scalars['String']['output']>;
  addressLine2?: Maybe<Scalars['String']['output']>;
  addressLine3?: Maybe<Scalars['String']['output']>;
  addressLine4?: Maybe<Scalars['String']['output']>;
  addressType?: Maybe<Scalars['String']['output']>;
  buildingId?: Maybe<Scalars['Int']['output']>;
  campusId?: Maybe<Scalars['String']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  coordinates?: Maybe<GeoLocation>;
  deliveryInstructions?: Maybe<Scalars['String']['output']>;
  floorNumber?: Maybe<Scalars['String']['output']>;
  isDefault?: Maybe<Scalars['Boolean']['output']>;
  locationName?: Maybe<Scalars['String']['output']>;
  neighborhood?: Maybe<Scalars['String']['output']>;
  organizationName?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  propertyNumber?: Maybe<Scalars['String']['output']>;
  propertyType?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  regionCampus?: Maybe<Scalars['String']['output']>;
  roomNumber?: Maybe<Scalars['String']['output']>;
  street?: Maybe<Scalars['String']['output']>;
  streetField1?: Maybe<Scalars['String']['output']>;
  streetField2?: Maybe<Scalars['String']['output']>;
  streetField3?: Maybe<Scalars['String']['output']>;
  streetField4?: Maybe<Scalars['String']['output']>;
  streetName?: Maybe<Scalars['String']['output']>;
  streetNumber?: Maybe<Scalars['String']['output']>;
  streetRange?: Maybe<Scalars['String']['output']>;
  subNeighborhood?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  unitNumber?: Maybe<Scalars['String']['output']>;
  unitType?: Maybe<Scalars['String']['output']>;
  updateTime?: Maybe<Scalars['String']['output']>;
};

export type OrderTrackerDetails = {
  __typename?: 'OrderTrackerDetails';
  actionTrack?: Maybe<Scalars['String']['output']>;
  address?: Maybe<OrderTrackerAddress>;
  advancedOrderTime?: Maybe<Scalars['String']['output']>;
  carsideOrder?: Maybe<TrackerCarsideOrder>;
  currentEstimatedWaitMinutesMessage?: Maybe<Scalars['String']['output']>;
  currentLocation?: Maybe<CurrentLocation>;
  deliveryLocation?: Maybe<GeoLocation>;
  deliveryStatus?: Maybe<Scalars['String']['output']>;
  driverId?: Maybe<Scalars['String']['output']>;
  driverName?: Maybe<Scalars['String']['output']>;
  lowerEstimatedWaitTime?: Maybe<Scalars['String']['output']>;
  majorStatusMessage?: Maybe<Scalars['String']['output']>;
  managerId?: Maybe<Scalars['String']['output']>;
  managerName?: Maybe<Scalars['String']['output']>;
  mapServiceProviders?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  middleEstimatedWaitTime?: Maybe<Scalars['String']['output']>;
  minorStatusMessage?: Maybe<Scalars['String']['output']>;
  orderKey?: Maybe<Scalars['String']['output']>;
  orderStatus?: Maybe<Scalars['String']['output']>;
  paymentAmount?: Maybe<Scalars['Float']['output']>;
  percentDistanceCompleted?: Maybe<Scalars['Float']['output']>;
  pollingIntervalMilliseconds?: Maybe<Scalars['Int']['output']>;
  precedingStops?: Maybe<Array<Maybe<PrecedingStops>>>;
  previousLocation?: Maybe<PreviousLocation>;
  products?: Maybe<Array<Maybe<OrderTrackerProduct>>>;
  serviceMethod?: Maybe<ServiceMethod>;
  statusUpdatedAtTime?: Maybe<Scalars['String']['output']>;
  stopNumber?: Maybe<Scalars['Int']['output']>;
  storeId?: Maybe<Scalars['String']['output']>;
  trackerCarImage?: Maybe<Scalars['String']['output']>;
  upperEstimatedWaitTime?: Maybe<Scalars['String']['output']>;
};

export type OrderTrackerInfo = {
  __typename?: 'OrderTrackerInfo';
  actionTrack?: Maybe<Scalars['String']['output']>;
  advancedOrderTime?: Maybe<Scalars['String']['output']>;
  orderDescription?: Maybe<Scalars['String']['output']>;
  orderTakeCompleteTime?: Maybe<Scalars['String']['output']>;
  storeId?: Maybe<Scalars['String']['output']>;
  storeOrderId?: Maybe<Scalars['String']['output']>;
};

export type OrderTrackerPart = {
  __typename?: 'OrderTrackerPart';
  name?: Maybe<Scalars['String']['output']>;
  toppings?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type OrderTrackerProduct = {
  __typename?: 'OrderTrackerProduct';
  name?: Maybe<Scalars['String']['output']>;
  parts?: Maybe<Array<Maybe<OrderTrackerPart>>>;
  quantity?: Maybe<Scalars['Int']['output']>;
};

export enum Part {
  FirstQuarter = 'FIRST_QUARTER',
  FourthQuarter = 'FOURTH_QUARTER',
  Left = 'LEFT',
  Right = 'RIGHT',
  SecondQuarter = 'SECOND_QUARTER',
  ThirdQuarter = 'THIRD_QUARTER',
  Whole = 'WHOLE'
}

/**  PaymentType is the object that represents the payment type */
export type Payment = {
  __typename?: 'Payment';
  /**  amount is the amount that was payed */
  amount?: Maybe<Scalars['Float']['output']>;
  /**  tipAmount is the tip amount that was payed */
  tipAmount?: Maybe<Scalars['Float']['output']>;
  /**  paymentType is the type of the payment */
  type: PaymentType;
  /**  walletInfo is the information about the Digital Wallet Payment */
  walletInfo?: Maybe<WalletInfo>;
};

/**  PaymentInput is used to define the payment of the order */
export type PaymentInput = {
  /**  amount is the amount that will be payed */
  amount: Scalars['Float']['input'];
  /**  creditCardInfo is the credit card information of the payment */
  creditCardInfo?: InputMaybe<CreditCardInfoInput>;
  giftCardInfo?: InputMaybe<GiftCardInfoInput>;
  /**  paymentType is the type of the payment */
  paymentType: PaymentType;
  /**  tipAmount is the tip amount that will be payed */
  tipAmount?: InputMaybe<Scalars['Float']['input']>;
  /**  type of the provided payment token */
  tokenType?: InputMaybe<Scalars['String']['input']>;
  /**  walletInfo is the information about the Digital Wallet (i.e Google Pay, Apple Pay) */
  walletInfo?: InputMaybe<WalletInfoInput>;
};

/**  PaymentOption is the object that represents the payment options of the cart */
export type PaymentOption = {
  __typename?: 'PaymentOption';
  /**  acceptableBrands are the credit card brands that are acceptable */
  acceptableBrands?: Maybe<Array<Maybe<CardType>>>;
  /**  enabled is a boolean that defines if the payment is enabled */
  enabled: Scalars['Boolean']['output'];
  /**  maximumAmount is the maximum amount that the payment accepts */
  maximumAmount?: Maybe<Scalars['Float']['output']>;
  /**  minimumAmount is the minimum amount that the payment accepts */
  minimumAmount?: Maybe<Scalars['Float']['output']>;
  /**  type is the type of the payment */
  type: PaymentType;
  /**  warningMessage is the warning message of the payment */
  warningMessage?: Maybe<Scalars['String']['output']>;
};

/**  PaymentType is used to define the type of the payment */
export enum PaymentType {
  ApplePay = 'APPLE_PAY',
  Cash = 'CASH',
  CashApp = 'CASH_APP',
  Check = 'CHECK',
  CreditCard = 'CREDIT_CARD',
  GiftCard = 'GIFT_CARD',
  Paypal = 'PAYPAL',
  Venmo = 'VENMO'
}

/**  placeOrder is the object that represents the order that was placed */
export type PlaceOrder = {
  __typename?: 'PlaceOrder';
  /**  needsInStoreProcessing is a boolean that defines if the order needs in store processing */
  needsInStoreProcessing?: Maybe<Scalars['Boolean']['output']>;
  /**  order is the order created */
  order?: Maybe<Order>;
  /**  status is the status of the order */
  status?: Maybe<Scalars['Int']['output']>;
};

/**  placeOrderInput is used to place an order */
export type PlaceOrderInput = {
  /**  cartId is the cart that will become an order */
  cartId: Scalars['String']['input'];
  /**  contactInfo is the contact information of the person that made the order */
  contactInfo: ContactInfoInput;
  /**  delivery is the delivery information of the order */
  delivery?: InputMaybe<DeliveryInfo>;
  /**  payments are the payments of the order */
  payments: Array<InputMaybe<PaymentInput>>;
  /**  It is used by native apps to signalize that this order should send push notification to the customer */
  pushNotify?: InputMaybe<PushNotifyInput>;
  /**  sourceOrganizationURI is the source organization URI of the order */
  sourceOrganizationURI?: InputMaybe<Scalars['String']['input']>;
  /**  storeId is the store of the cart that will become an order */
  storeId: Scalars['String']['input'];
  /**  Verification code for Loyalty Fraud Detection (2-Factor Authentication) */
  verificationCode?: InputMaybe<Scalars['String']['input']>;
};

export enum Portion {
  Extra = 'EXTRA',
  Light = 'LIGHT',
  None = 'NONE',
  Standard = 'STANDARD'
}

/**  PortionQuantity is used to define the quantity of a part in the product */
export enum PortionQuantity {
  Double = 'DOUBLE',
  Extra = 'EXTRA',
  Light = 'LIGHT',
  None = 'NONE',
  Normal = 'NORMAL'
}

export type PrecedingStop = {
  __typename?: 'PrecedingStop';
  stopLocation?: Maybe<GeoLocation>;
  stopNumber?: Maybe<Scalars['Int']['output']>;
};

export type PrecedingStops = {
  __typename?: 'PrecedingStops';
  stopLocation?: Maybe<GeoLocation>;
  stopNumber?: Maybe<Scalars['Int']['output']>;
};

export type PreviousLocation = {
  __typename?: 'PreviousLocation';
  bearing?: Maybe<Scalars['Int']['output']>;
  latitude?: Maybe<Scalars['String']['output']>;
  longitude?: Maybe<Scalars['String']['output']>;
};

export type PreviousOrderCategory = {
  __typename?: 'PreviousOrderCategory';
  categoryName: Scalars['String']['output'];
  products?: Maybe<Array<Maybe<PreviousOrderProductBuilder>>>;
};

export type PreviousOrderCategoryWithProductsByPart = {
  __typename?: 'PreviousOrderCategoryWithProductsByPart';
  categoryName?: Maybe<Scalars['String']['output']>;
  products?: Maybe<Array<Maybe<PreviousOrderProductByPart>>>;
};

export type PreviousOrderIngredientPart = {
  __typename?: 'PreviousOrderIngredientPart';
  code?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  portionQuantity?: Maybe<Scalars['String']['output']>;
};

export type PreviousOrderPizzaModal = {
  __typename?: 'PreviousOrderPizzaModal';
  acceptText?: Maybe<Scalars['String']['output']>;
  declineText?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  heading?: Maybe<Scalars['String']['output']>;
  modalTitle?: Maybe<Scalars['String']['output']>;
  previousOrderPizzaList?: Maybe<Array<Maybe<PreviousOrderProductBuilder>>>;
};

export type PreviousOrderProductBuilder = {
  __typename?: 'PreviousOrderProductBuilder';
  baseCode?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  heroType?: Maybe<Scalars['String']['output']>;
  image?: Maybe<ImageBase>;
  maxQuantity?: Maybe<Scalars['Int']['output']>;
  missingItemsMessage?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  productCode?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['String']['output']>;
  productKey?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['Int']['output']>;
  selectedCookingInstructions?: Maybe<Array<Maybe<SelectedCookingInstruction>>>;
  selectedOptions?: Maybe<Array<Maybe<SelectedOptionsBuilder>>>;
  selectedSideOptions?: Maybe<Array<Maybe<SelectedSideOptionsBuilder>>>;
  sizeCode?: Maybe<Scalars['String']['output']>;
  sku?: Maybe<Scalars['String']['output']>;
  specialInstructions?: Maybe<Scalars['String']['output']>;
  tileType?: Maybe<Scalars['String']['output']>;
};

export type PreviousOrderProductByPart = {
  __typename?: 'PreviousOrderProductByPart';
  baseCode?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  missingOptions?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  name?: Maybe<Scalars['String']['output']>;
  parts?: Maybe<Array<Maybe<PreviousOrderProductPart>>>;
  productCode?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['String']['output']>;
  productKey?: Maybe<Scalars['String']['output']>;
  selectedCookingInstructions?: Maybe<Array<Maybe<SelectedCookingInstruction>>>;
  sides?: Maybe<Array<Maybe<ProductSide>>>;
  sizeCode?: Maybe<Scalars['String']['output']>;
  sku?: Maybe<Scalars['String']['output']>;
  specialInstructions?: Maybe<Scalars['String']['output']>;
};

export type PreviousOrderProductPart = {
  __typename?: 'PreviousOrderProductPart';
  ingredients?: Maybe<Array<Maybe<PreviousOrderIngredientPart>>>;
  productPart?: Maybe<Part>;
};

export type Price = {
  __typename?: 'Price';
  cents: Scalars['String']['output'];
  dollars: Scalars['String']['output'];
  label: Scalars['String']['output'];
  quantifier?: Maybe<Scalars['String']['output']>;
  symbol: Scalars['String']['output'];
};

export type Pricing = {
  __typename?: 'Pricing';
  discount?: Maybe<Scalars['Float']['output']>;
  menuPrice?: Maybe<Scalars['Float']['output']>;
  net?: Maybe<Scalars['Float']['output']>;
  paymentDue?: Maybe<Scalars['Float']['output']>;
  paymentTotal: Scalars['Float']['output'];
  tax1?: Maybe<Scalars['Float']['output']>;
  tax2?: Maybe<Scalars['Float']['output']>;
  tip?: Maybe<Scalars['Float']['output']>;
};

/**  PricingDeal is the object that represents the deal of the product */
export type PricingDeal = {
  __typename?: 'PricingDeal';
  /**  code is the code of the deal */
  code: Scalars['String']['output'];
  /**  discount is the discount of the deal */
  discount: Scalars['Float']['output'];
  /**  id is the id of the deal */
  id: Scalars['String']['output'];
  /**  taxable is a boolean that defines if the deal is taxable */
  taxable: Scalars['Boolean']['output'];
  /**  type is the type of the deal */
  type: Scalars['String']['output'];
};

export type PricingDealInput = {
  code: Scalars['String']['input'];
  discount: Scalars['Float']['input'];
  id: Scalars['String']['input'];
  taxable: Scalars['Boolean']['input'];
  type: Scalars['String']['input'];
};

export type Product = {
  __typename?: 'Product';
  availableToppings?: Maybe<Array<Maybe<Topping>>>;
  bases?: Maybe<Array<Maybe<Base>>>;
  boneless?: Maybe<Scalars['Boolean']['output']>;
  breadType?: Maybe<Scalars['String']['output']>;
  cartProductId?: Maybe<Scalars['String']['output']>;
  categoryCode?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  dealDefaultVariant?: Maybe<Scalars['String']['output']>;
  defaultVariant?: Maybe<Scalars['String']['output']>;
  description: Scalars['String']['output'];
  disclaimerIcons?: Maybe<Array<Maybe<DisclaimerIcon>>>;
  heroType?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  image: Scalars['String']['output'];
  isBuildYourOwn?: Maybe<Scalars['Boolean']['output']>;
  isDefaultImage?: Maybe<Scalars['Boolean']['output']>;
  isLargeCell: Scalars['Boolean']['output'];
  isPopular: Scalars['Boolean']['output'];
  largeCellImage?: Maybe<Scalars['String']['output']>;
  maxOptionQty?: Maybe<Scalars['String']['output']>;
  maxQuantity: Scalars['Int']['output'];
  maxSauceQty?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  newItem?: Maybe<Scalars['Boolean']['output']>;
  noSauceCode?: Maybe<Scalars['String']['output']>;
  /**  optIn object supports single use plastics cups/dressings selection dialog */
  optIn?: Maybe<ProductOptIn>;
  partCount?: Maybe<Scalars['String']['output']>;
  path: Scalars['String']['output'];
  portions?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  price: Scalars['Float']['output'];
  productType: Scalars['String']['output'];
  quantity?: Maybe<Scalars['Int']['output']>;
  relatedProducts?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  sides?: Maybe<Array<Maybe<Side>>>;
  singleUsePlasticEnabled?: Maybe<Scalars['Boolean']['output']>;
  size?: Maybe<Scalars['String']['output']>;
  sizes?: Maybe<Array<Maybe<Size>>>;
  /**  sodiumWarningEnabled is a boolean that indicates if the product qualifies for sodium warning */
  sodiumWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  /**  sugarWarningEnabled is a boolean that indicates if the product qualifies for sugar warning */
  sugarWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  tags?: Maybe<CategoryTags>;
  tileType?: Maybe<Scalars['String']['output']>;
  trendingItem?: Maybe<Scalars['Boolean']['output']>;
  upChargePriceLabel?: Maybe<Scalars['String']['output']>;
  variants?: Maybe<Array<Maybe<Variant>>>;
  wings?: Maybe<Scalars['Boolean']['output']>;
};

export type ProductBuilder = {
  __typename?: 'ProductBuilder';
  base?: Maybe<BaseSelectionBuilder>;
  bases: Array<Maybe<ProductBuilderBase>>;
  boneless?: Maybe<Scalars['Boolean']['output']>;
  breadType?: Maybe<Scalars['String']['output']>;
  cookingInstructions?: Maybe<Array<Maybe<CookingInstruction>>>;
  description: Scalars['String']['output'];
  disclaimerDescriptions?: Maybe<Array<Maybe<DisclaimerDescription>>>;
  heroType?: Maybe<Scalars['String']['output']>;
  hideSummaryImage: Scalars['Boolean']['output'];
  imageBases?: Maybe<Array<Maybe<ImageBase>>>;
  images?: Maybe<Array<Maybe<Image>>>;
  itemSummary?: Maybe<Array<Maybe<ItemSummary>>>;
  maxQuantity: Scalars['Int']['output'];
  menuOptions?: Maybe<MenuOptionGroupBuilder>;
  minQuantity: Scalars['Int']['output'];
  name: Scalars['String']['output'];
  newItem?: Maybe<Scalars['Boolean']['output']>;
  optIn?: Maybe<ProductOptIn>;
  options?: Maybe<Array<Maybe<OptionGroupBuilder>>>;
  partOptions?: Maybe<Array<Maybe<Item>>>;
  portionOptions?: Maybe<Array<Maybe<Item>>>;
  productType: Scalars['String']['output'];
  quantity: Scalars['Int']['output'];
  quantityLabel?: Maybe<Scalars['String']['output']>;
  selectedBase?: Maybe<Scalars['String']['output']>;
  selectedCookingInstructions?: Maybe<Array<Maybe<SelectedCookingInstruction>>>;
  selectedOptions?: Maybe<Array<Maybe<SelectedOptionsBuilder>>>;
  selectedSideOptions?: Maybe<Array<Maybe<SelectedSideOptionsBuilder>>>;
  selectedSize?: Maybe<Scalars['String']['output']>;
  showBase?: Maybe<Scalars['Boolean']['output']>;
  showBaseImages?: Maybe<Scalars['Boolean']['output']>;
  showSizes?: Maybe<Scalars['Boolean']['output']>;
  sideOptions?: Maybe<Array<Maybe<SideOptionGroupBuilder>>>;
  singleUsePlasticEnabled?: Maybe<Scalars['Boolean']['output']>;
  sizeLabel?: Maybe<Scalars['String']['output']>;
  sizes?: Maybe<Array<Maybe<ProductBuilderSize>>>;
  /**  sodiumWarningEnabled is a boolean that indicates if the product qualifies for sodium warning */
  sodiumWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  sugarWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  tags?: Maybe<CategoryTags>;
  tileType?: Maybe<Scalars['String']['output']>;
  toastMessages?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  toppingQuantityMessage?: Maybe<Scalars['String']['output']>;
  trendingItem?: Maybe<Scalars['Boolean']['output']>;
  unavailableSizesMessage?: Maybe<Scalars['String']['output']>;
  warningOptionQuantity?: Maybe<Scalars['Int']['output']>;
  wings?: Maybe<Scalars['Boolean']['output']>;
};

export type ProductBuilderBase = {
  __typename?: 'ProductBuilderBase';
  allowedSeasonings?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  defaultSeasoning?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  disabled?: Maybe<Scalars['Boolean']['output']>;
  disabledReason?: Maybe<Scalars['String']['output']>;
  image?: Maybe<Scalars['String']['output']>;
  imageBase?: Maybe<ImageBase>;
  isNew?: Maybe<Scalars['Boolean']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  sortSeq?: Maybe<Scalars['Int']['output']>;
  tags?: Maybe<CategoryTags>;
  tier1?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  tier2?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  tier3?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  tier4?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  upChargeDisclaimer?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  upChargeDisclaimerLabel?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export type ProductBuilderInput = {
  baseCode?: InputMaybe<Scalars['String']['input']>;
  cartFilter?: InputMaybe<CartFilterInput>;
  dealFilter?: InputMaybe<DealFilterInput>;
  productCode: Scalars['String']['input'];
  quantity?: InputMaybe<Scalars['Int']['input']>;
  selectedCookingInstructions?: InputMaybe<Array<InputMaybe<SelectedCookingInstructionInput>>>;
  selectedOptions?: InputMaybe<Array<InputMaybe<SelectedOptionsBuilderInput>>>;
  selectedSideOptions?: InputMaybe<Array<InputMaybe<SelectedSideOptionsBuilderInput>>>;
  sizeCode?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};

export type ProductBuilderItemSummaryInput = {
  baseCode?: InputMaybe<Scalars['String']['input']>;
  productCode: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
  selectedCookingInstructions?: InputMaybe<Array<InputMaybe<SelectedCookingInstructionInput>>>;
  selectedOptions?: InputMaybe<Array<InputMaybe<SelectedOptionsInput>>>;
  selectedSideOptions?: InputMaybe<Array<InputMaybe<SelectedSideOptionsInput>>>;
  sizeCode?: InputMaybe<Scalars['String']['input']>;
  storeId: Scalars['String']['input'];
};

export type ProductBuilderSize = {
  __typename?: 'ProductBuilderSize';
  code?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  disabled?: Maybe<Scalars['Boolean']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  sortSeq?: Maybe<Scalars['String']['output']>;
};

/**  ProductInstance is the object that represents the instance of the product */
export type ProductInstance = {
  __typename?: 'ProductInstance';
  /**  charges are the charges of the instance, that will set the payment required */
  charges?: Maybe<CartProductCharges>;
  /**  id is the id of the instance */
  id: Scalars['ID']['output'];
};

export type ProductInstanceInput = {
  charges?: InputMaybe<CartProductChargesInput>;
  id: Scalars['ID']['input'];
};

/**  ProductInstanceSurcharge is the object that represents the surcharge of the product instance */
export type ProductInstanceSurcharge = {
  __typename?: 'ProductInstanceSurcharge';
  /**  code is the code of the surcharge */
  code: Scalars['String']['output'];
  /**  id is the id of the surcharge */
  id: Scalars['String']['output'];
  /**  price is the price of the surcharge */
  price: Scalars['Float']['output'];
};

export type ProductInstanceSurchargeInput = {
  code: Scalars['String']['input'];
  id: Scalars['String']['input'];
  price: Scalars['Float']['input'];
};

/**  ProductInstruction is the object that represents the cooking instructions of the product */
export type ProductInstruction = {
  __typename?: 'ProductInstruction';
  /**  code is the code of the cooking instruction */
  code: Scalars['String']['output'];
  /**  comment is a comment to define the cooking instructions */
  comment: Scalars['String']['output'];
  /**  description describes the instruction and can be translated to different languages given the locale */
  description?: Maybe<Scalars['String']['output']>;
  /**  isDefault is a boolean flag for whether the instruction is a default option for the given variant */
  isDefault: Scalars['Boolean']['output'];
};

/**  ProductInstructionInput is used to define the cooking instructions of the product */
export type ProductInstructionInput = {
  /**  code is the code of the cooking instruction */
  code: Scalars['String']['input'];
  /**  comment is a comment to define the cooking instructions */
  comment: Scalars['String']['input'];
};

export type ProductModifier = {
  __typename?: 'ProductModifier';
  /**  code is the code of the side */
  code?: Maybe<Scalars['String']['output']>;
  /**  quantity is the quantity of the side */
  quantity?: Maybe<Scalars['String']['output']>;
};

export type ProductModifierInput = {
  code: Scalars['String']['input'];
  isDefaultSeasoning?: InputMaybe<Scalars['Boolean']['input']>;
  isSeasoning?: InputMaybe<Scalars['Boolean']['input']>;
  portionQuantity: Scalars['String']['input'];
};

/**  ProductNutrition is used to define the nutrition of the product */
export type ProductNutrition = {
  __typename?: 'ProductNutrition';
  /**  calories is the calories of the product */
  calories?: Maybe<Scalars['String']['output']>;
};

export type ProductOptIn = {
  __typename?: 'ProductOptIn';
  heading?: Maybe<Scalars['String']['output']>;
  no?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  yes?: Maybe<Scalars['String']['output']>;
};

/**  ProductPart is the object that represents the part of the product */
export type ProductPart = {
  __typename?: 'ProductPart';
  /**  translated description of all ingredients for this part */
  description?: Maybe<Scalars['String']['output']>;
  /**  ingredients are the ingredients of the part */
  ingredients: Array<IngredientPart>;
  /**  translated name of the product part */
  label?: Maybe<Scalars['String']['output']>;
  /**  productPart is the part of the product */
  productPart: Part;
};

export type ProductPartInput = {
  ingredients: Array<IngredientPartInput>;
  productPart: Part;
};

/**  ProductSide is the object that represents the side of the product */
export type ProductSide = {
  __typename?: 'ProductSide';
  /**  code is the code of the side */
  code: Scalars['String']['output'];
  /**  disclaimers icons to display on the side */
  disclaimerIcons?: Maybe<Array<Maybe<DisclaimerIcon>>>;
  /**  name is the name of the side */
  name: Scalars['String']['output'];
  /**  nutrition is the nutrition information of the product */
  nutrition?: Maybe<ProductNutrition>;
  /**  quantity is the quantity of the side */
  quantity: Scalars['Int']['output'];
  /**  Informs if the sugar warning must be displayed */
  sugarWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
};

/**  ProductSideCharge is the object that represents the charges of the side in the product instance */
export type ProductSideCharge = {
  __typename?: 'ProductSideCharge';
  /**  code is the code of the side */
  code: Scalars['String']['output'];
  /**  price is the price of the side */
  price: Scalars['Float']['output'];
};

export type ProductSideChargeInput = {
  code: Scalars['String']['input'];
  price: Scalars['Float']['input'];
};

export type ProductSideInput = {
  code: Scalars['String']['input'];
  quantity: Scalars['Int']['input'];
};

export type ProgramDetail = {
  __typename?: 'ProgramDetail';
  answer: Answer;
  question: Scalars['String']['output'];
};

export enum Promotion {
  Aaa = 'AAA',
  Cobb = 'COBB'
}

/**  Indicate that this order should send push notification to the customer. */
export type PushNotifyInput = {
  externalUserId?: InputMaybe<Scalars['String']['input']>;
  token?: InputMaybe<Scalars['String']['input']>;
};

export type PushTokenInput = {
  pulseOrderGuid: Scalars['String']['input'];
  token: Scalars['String']['input'];
  type?: InputMaybe<PushTokenType>;
};

export enum PushTokenType {
  LiveActivity = 'LIVE_ACTIVITY'
}

export type Query = {
  __typename?: 'Query';
  bounceBackOfferTermsAndConditions?: Maybe<BounceBackOfferTermsAndConditions>;
  braintreeToken: Braintree;
  bundle: BundleDeal;
  campaign?: Maybe<Campaigns>;
  campaignAdvertisementTile?: Maybe<CampaignTiles>;
  campaignTilesByLocation?: Maybe<CampaignTilesByLocation>;
  campaignTilesList?: Maybe<Campaign>;
  campusBuildings?: Maybe<Array<Maybe<CampusBuilding>>>;
  campusRegions?: Maybe<Array<Maybe<CampusRegion>>>;
  campusSites?: Maybe<Array<Maybe<CampusSite>>>;
  categories: Array<Maybe<Category>>;
  categoriesV2: Array<Maybe<Category>>;
  category?: Maybe<Category>;
  checkBounceBackOfferEligibility?: Maybe<BounceBackOfferEligibility>;
  checkDeliveryInsuranceEligibility?: Maybe<LoyaltyRecoveryOrder>;
  checksForIntent?: Maybe<Array<Maybe<Checks>>>;
  claimJustifications?: Maybe<Array<Maybe<ClaimJustification>>>;
  contentPagesByPath?: Maybe<Array<Maybe<ContentPagesByPath>>>;
  cotAutoClaimTiles?: Maybe<CotAutoClaimTiles>;
  customer: Customer;
  customerCardsV2: CustomerCards;
  deal?: Maybe<Deal>;
  dealValidations?: Maybe<Scalars['Boolean']['output']>;
  deals?: Maybe<Array<Maybe<Deal>>>;
  dealsList?: Maybe<Array<Maybe<Deal>>>;
  emergencyEligibility?: Maybe<EmergencyEligibility>;
  /**  get the cart based on the storeId and cartId */
  getCart: Cart;
  getDealHeaders?: Maybe<Array<Maybe<DealHeader>>>;
  getDraftDeal?: Maybe<DraftDeal>;
  getOtcMaskedPhone: Scalars['String']['output'];
  getRatingQuestions?: Maybe<GetRatingQuestionsResponse>;
  giftCardBalanceApplySuggestion: GiftCardBalanceApplySuggestionOutput;
  giftCardBalanceInquiry?: Maybe<GiftCardBalance>;
  legalAndDisclosure: Array<Maybe<LegalAndDisclosure>>;
  legalAndDisclosureV2: Array<Maybe<LegalAndDisclosure>>;
  localDealsList?: Maybe<Array<Maybe<Deal>>>;
  logout?: Maybe<Scalars['Boolean']['output']>;
  loyaltyAvailabilityCounters?: Maybe<LoyaltyAvailabilityCounters>;
  loyaltyDeals?: Maybe<Array<Maybe<Reward>>>;
  loyaltyNextStep?: Maybe<LoyaltyNextStep>;
  loyaltyPoints?: Maybe<Loyalty>;
  loyaltyRecoveryOrderCoupons?: Maybe<LoyaltyRecoveryOrder>;
  loyaltyRewards?: Maybe<LoyaltyRewards>;
  myDealsAndRewardsFaq: MdrFaq;
  myDealsAndRewardsFaqV2: MdrFaq;
  oneTimeCodeTiles?: Maybe<OneTimeCodeTiles>;
  orderEvents?: Maybe<Array<Maybe<OrderEvent>>>;
  orderSummary: OrderSummary;
  /**  @deprecated(reason: "Use orderTrackerDetailsV2 instead"), this orderTrackerDetails query will be removed on https://jira.dominos.com/browse/GR-1667 */
  orderTrackerDetails: OrderTrackerDetails;
  orderTrackerDetailsV2: OrderTrackerDetails;
  orderTrackerInfo: Array<Maybe<OrderTrackerInfo>>;
  orderTrackerInfoAutoSearch?: Maybe<Array<Maybe<OrderTrackerInfo>>>;
  orders?: Maybe<Scalars['Boolean']['output']>;
  paymentTokenizeTemplate?: Maybe<TokenizeTemplate>;
  previousOrderCategories?: Maybe<Array<Maybe<PreviousOrderCategory>>>;
  previousOrderPizzaModal?: Maybe<PreviousOrderPizzaModal>;
  product?: Maybe<ProductBuilder>;
  productBuilderItemSummary?: Maybe<Array<Maybe<ItemSummary>>>;
  rewardValidations?: Maybe<Scalars['Boolean']['output']>;
  seoAttributeByPath?: Maybe<SeoAttribute>;
  stJudeDonationTracker?: Maybe<StJudeDonationTracker>;
  stJudeThanksAndGivingHomePage?: Maybe<StJudeThanksAndGivingHomePage>;
  stJudeThanksAndGivingOcpAndTrackerTile?: Maybe<StJudeThanksAndGivingOcpAndTrackerTile>;
  store?: Maybe<StoreProfile>;
  storeAvailabilityByDate?: Maybe<StoreFutureAvailability>;
  storeAvailabilityValidation?: Maybe<ValidationResult>;
  stores?: Maybe<Array<Maybe<Store>>>;
  storesByGeolocation?: Maybe<Array<Maybe<Store>>>;
  storesByPlaceId?: Maybe<StoresByPlaceIdOutput>;
  storesV2?: Maybe<StoresInformation>;
  term?: Maybe<Term>;
  termV2?: Maybe<Term>;
  tipData?: Maybe<TipData>;
  tipDataV2?: Maybe<TipData>;
  upsellForOrder?: Maybe<UpsellForOrder>;
  upsellProductOptions?: Maybe<Array<Maybe<Upsell>>>;
  /**  get the vehicle options */
  vehicleOptions?: Maybe<VehicleOptions>;
};


export type QueryBounceBackOfferTermsAndConditionsArgs = {
  bounceBackOfferId: Scalars['String']['input'];
};


export type QueryBraintreeTokenArgs = {
  braintreeInput: BraintreeInput;
};


export type QueryBundleArgs = {
  dealCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type QueryCampaignArgs = {
  dateTime: Scalars['String']['input'];
  locale: Scalars['String']['input'];
  market: Scalars['String']['input'];
};


export type QueryCampaignAdvertisementTileArgs = {
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryCampaignTilesByLocationArgs = {
  locationInput: CampaignLocationInput;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryCampaignTilesListArgs = {
  componentImagesType?: InputMaybe<ComponentImagesType>;
  storeId?: InputMaybe<Scalars['String']['input']>;
  tilesComponent?: InputMaybe<TilesComponent>;
};


export type QueryCampusBuildingsArgs = {
  siteId: Scalars['Int']['input'];
};


export type QueryCampusSitesArgs = {
  regionId: Scalars['Int']['input'];
};


export type QueryCategoriesArgs = {
  dealFilter?: InputMaybe<DealFilterInput>;
  excludedIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryCategoriesV2Args = {
  dealFilter?: InputMaybe<DealFilterInput>;
  excludedIds?: InputMaybe<Array<InputMaybe<Scalars['String']['input']>>>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryCategoryArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  categoryId: Scalars['String']['input'];
  dealFilter?: InputMaybe<DealFilterInput>;
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryCheckBounceBackOfferEligibilityArgs = {
  bounceBackOfferInput?: InputMaybe<BounceBackOfferEligibilityInput>;
};


export type QueryCheckDeliveryInsuranceEligibilityArgs = {
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  pulseOrderGuid?: InputMaybe<Scalars['String']['input']>;
  storeOrderId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryChecksForIntentArgs = {
  checksIntent: ChecksInput;
};


export type QueryContentPagesByPathArgs = {
  path: Scalars['String']['input'];
};


export type QueryCotAutoClaimTilesArgs = {
  userEmail: Scalars['String']['input'];
};


export type QueryDealArgs = {
  cartId: Scalars['String']['input'];
  componentImagesType?: InputMaybe<ComponentImagesType>;
  dealCode: Scalars['String']['input'];
  locale?: InputMaybe<Scalars['String']['input']>;
  storeId: Scalars['String']['input'];
};


export type QueryDealValidationsArgs = {
  cartId: Scalars['String']['input'];
  dealCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type QueryDealsArgs = {
  componentImagesType?: InputMaybe<ComponentImagesType>;
  isFeatured?: InputMaybe<Scalars['Boolean']['input']>;
  serviceMethod?: InputMaybe<ServiceMethod>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryDealsListArgs = {
  componentImagesType?: InputMaybe<ComponentImagesType>;
  serviceMethod?: InputMaybe<ServiceMethod>;
  storeId?: InputMaybe<Scalars['String']['input']>;
  tilesComponent?: InputMaybe<TilesComponent>;
};


export type QueryEmergencyEligibilityArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  email?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetCartArgs = {
  cartId: Scalars['String']['input'];
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
  storeId: Scalars['String']['input'];
};


export type QueryGetDealHeadersArgs = {
  storeId: Scalars['String']['input'];
};


export type QueryGetDraftDealArgs = {
  cartId: Scalars['String']['input'];
};


export type QueryGetOtcMaskedPhoneArgs = {
  email: Scalars['String']['input'];
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type QueryGetRatingQuestionsArgs = {
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
  storeOrderId: Scalars['String']['input'];
};


export type QueryGiftCardBalanceApplySuggestionArgs = {
  giftCardBalanceApplySuggestionInput: GiftCardBalanceApplySuggestionInput;
};


export type QueryGiftCardBalanceInquiryArgs = {
  giftCardInquiryInput?: InputMaybe<GiftCardInquiryInput>;
  recaptcha?: InputMaybe<Scalars['String']['input']>;
};


export type QueryLocalDealsListArgs = {
  componentImagesType?: InputMaybe<ComponentImagesType>;
  serviceMethod?: InputMaybe<ServiceMethod>;
  storeId?: InputMaybe<Scalars['String']['input']>;
  tilesComponent?: InputMaybe<TilesComponent>;
};


export type QueryLoyaltyAvailabilityCountersArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryLoyaltyDealsArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryLoyaltyNextStepArgs = {
  cartId: Scalars['String']['input'];
  couponCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type QueryLoyaltyPointsArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryLoyaltyRecoveryOrderCouponsArgs = {
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  pulseOrderGuid?: InputMaybe<Scalars['String']['input']>;
  storeOrderId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryLoyaltyRewardsArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryOrderEventsArgs = {
  actionTrack: Scalars['String']['input'];
};


export type QueryOrderSummaryArgs = {
  actionTrack: Scalars['String']['input'];
};


export type QueryOrderTrackerDetailsArgs = {
  actionTrack?: InputMaybe<Scalars['String']['input']>;
  locale: Scalars['String']['input'];
  market: Scalars['String']['input'];
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  storeOrderId: Scalars['String']['input'];
};


export type QueryOrderTrackerDetailsV2Args = {
  actionTrack?: InputMaybe<Scalars['String']['input']>;
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber?: InputMaybe<Scalars['String']['input']>;
  storeOrderId: Scalars['String']['input'];
};


export type QueryOrderTrackerInfoArgs = {
  locale: Scalars['String']['input'];
  market: Scalars['String']['input'];
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber: Scalars['String']['input'];
};


export type QueryPaymentTokenizeTemplateArgs = {
  tokenizeInput: TokenizeTemplateInput;
};


export type QueryPreviousOrderCategoriesArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryPreviousOrderPizzaModalArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  dealCode?: InputMaybe<Scalars['String']['input']>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};


export type QueryProductArgs = {
  input: ProductBuilderInput;
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
  revalidate?: InputMaybe<Scalars['Boolean']['input']>;
  updatedVariant?: InputMaybe<Scalars['Boolean']['input']>;
};


export type QueryProductBuilderItemSummaryArgs = {
  input: ProductBuilderItemSummaryInput;
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
};


export type QueryRewardValidationsArgs = {
  cartId?: InputMaybe<Scalars['String']['input']>;
  dealCode: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type QuerySeoAttributeByPathArgs = {
  path: Scalars['String']['input'];
};


export type QueryStJudeThanksAndGivingOcpAndTrackerTileArgs = {
  storeId: Scalars['String']['input'];
  storeOrderId: Scalars['String']['input'];
};


export type QueryStoreArgs = {
  filter: StoreFilterInput;
  serviceMethod?: InputMaybe<ServiceMethod>;
};


export type QueryStoreAvailabilityByDateArgs = {
  date: Scalars['String']['input'];
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
  storeId: Scalars['String']['input'];
  time?: InputMaybe<Scalars['String']['input']>;
};


export type QueryStoreAvailabilityValidationArgs = {
  date: Scalars['String']['input'];
  serviceMethod: ServiceMethod;
  storeId: Scalars['String']['input'];
  time: Scalars['String']['input'];
};


export type QueryStoresArgs = {
  filter: StoresFilterInput;
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
};


export type QueryStoresByGeolocationArgs = {
  filter: StoreCoordinatesFilterInput;
};


export type QueryStoresByPlaceIdArgs = {
  placeId?: InputMaybe<Scalars['String']['input']>;
  serviceMethod?: InputMaybe<ServiceMethod>;
};


export type QueryStoresV2Args = {
  filter: StoresFilterInput;
  locale?: InputMaybe<Scalars['String']['input']>;
  market?: InputMaybe<Scalars['String']['input']>;
};


export type QueryTermArgs = {
  type: TypeOfTerms;
};


export type QueryTermV2Args = {
  type: TypeOfTerms;
};


export type QueryUpsellForOrderArgs = {
  cartId: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
};


export type QueryUpsellProductOptionsArgs = {
  input: UpsellInput;
};

export type Question = {
  __typename?: 'Question';
  id?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
};

/**  QuickAddProductInput represents a single product to be added to the cart */
export type QuickAddProductInput = {
  /**  Product code of the product that will be added */
  productCode: Scalars['String']['input'];
};

/**  QuickAddProductMenuInput is used to add a product to the cart with a productCode, quantity and deal filter quickly */
export type QuickAddProductMenuInput = {
  /**  cartId is the cart that the product will be added */
  cartId: Scalars['String']['input'];
  /**  dealFilter is the deal filter that will be added with the product */
  dealFilter?: InputMaybe<DealFilterInput>;
  /**  productCode is the product code of the product that will be added */
  productCode: Scalars['String']['input'];
  /**  quantity is the quantity of the product that will be added */
  quantity?: InputMaybe<Scalars['Int']['input']>;
  /**  storeId is the store of the cart that the product will be added */
  storeId: Scalars['String']['input'];
};

/**  QuickAddProductsInput is used to add multiple products to the cart with productCodes */
export type QuickAddProductsInput = {
  /**  avoidProductDuplication when true prevents adding duplicate products to the cart */
  avoidProductDuplication?: InputMaybe<Scalars['Boolean']['input']>;
  /**  Cart that the products will be added to */
  cartId: Scalars['String']['input'];
  /**  deal to be applied to all products */
  dealCode?: InputMaybe<Scalars['String']['input']>;
  /**  list of products to br add to the cart */
  products: Array<QuickAddProductInput>;
  /**  storeId */
  storeId: Scalars['String']['input'];
};

export type RatingAnswerInput = {
  feedbackResponse: Scalars['String']['input'];
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  phoneNumber: Scalars['String']['input'];
  questionId: Scalars['String']['input'];
  storeId: Scalars['String']['input'];
  storeOrderId: Scalars['String']['input'];
};

export type Reward = {
  __typename?: 'Reward';
  availability?: Maybe<Scalars['String']['output']>;
  availabilityText?: Maybe<Scalars['String']['output']>;
  cartDealLimitReached?: Maybe<Scalars['Boolean']['output']>;
  challengeStatus?: Maybe<ChallengeStatus>;
  code?: Maybe<Scalars['String']['output']>;
  daysRemainingText?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  disclaimer?: Maybe<Scalars['String']['output']>;
  emphasisText?: Maybe<Scalars['String']['output']>;
  footerText?: Maybe<Scalars['String']['output']>;
  hasSlots?: Maybe<Scalars['Boolean']['output']>;
  imageBase?: Maybe<ImageBase>;
  imageBase2?: Maybe<ImageBase>;
  isMemberOnlyOffer?: Maybe<Scalars['Boolean']['output']>;
  isRedeemDeal?: Maybe<Scalars['Boolean']['output']>;
  limitPerOrder?: Maybe<Scalars['Int']['output']>;
  locked?: Maybe<Scalars['Boolean']['output']>;
  lockedText?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  ordersCompleted?: Maybe<Scalars['Int']['output']>;
  ordersCriteria?: Maybe<Scalars['Int']['output']>;
  ordersPending?: Maybe<Scalars['Int']['output']>;
  points?: Maybe<Scalars['Int']['output']>;
  quantity?: Maybe<Scalars['Int']['output']>;
  ribbonText?: Maybe<Scalars['String']['output']>;
  showAvailabilityText: Scalars['Boolean']['output'];
  showDaysRemainingText?: Maybe<Scalars['Boolean']['output']>;
  showMemberOnlyOfferBanner?: Maybe<Scalars['Boolean']['output']>;
  startScreenFooterText?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  termsAndConditions?: Maybe<Scalars['String']['output']>;
  termsAndConditionsLink?: Maybe<Scalars['String']['output']>;
  tileType?: Maybe<Scalars['String']['output']>;
  titleImageBase?: Maybe<ImageBase>;
  type?: Maybe<Scalars['String']['output']>;
};

export type RewardGroups = {
  __typename?: 'RewardGroups';
  cartDealLimitReached?: Maybe<Scalars['Boolean']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  locked?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  rewards?: Maybe<Array<Maybe<Reward>>>;
};

export type SeoAttribute = {
  __typename?: 'SEOAttribute';
  metaDescription?: Maybe<Scalars['String']['output']>;
  metaKeywords?: Maybe<Scalars['String']['output']>;
  metaTitle?: Maybe<Scalars['String']['output']>;
  pageTitle?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  seoAttributeKey?: Maybe<Scalars['String']['output']>;
};

export type SaltWarningInfo = {
  __typename?: 'SaltWarningInfo';
  city?: Maybe<Scalars['String']['output']>;
  disclaimer?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['Boolean']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  preIconText?: Maybe<Scalars['String']['output']>;
};

export type SavedCreditCard = {
  __typename?: 'SavedCreditCard';
  cardId: Scalars['String']['output'];
  securityCode: Scalars['String']['output'];
};

export type SavedCreditCardInput = {
  cardId: Scalars['String']['input'];
  securityCode: Scalars['String']['input'];
};

export type SelectedCookingInstruction = {
  __typename?: 'SelectedCookingInstruction';
  cookingInstructionCode: Scalars['String']['output'];
  cookingInstructionGroupCode: Scalars['String']['output'];
};

export type SelectedCookingInstructionInput = {
  cookingInstructionCode?: InputMaybe<Scalars['String']['input']>;
  cookingInstructionGroupCode?: InputMaybe<Scalars['String']['input']>;
};

export type SelectedOptionsBuilder = {
  __typename?: 'SelectedOptionsBuilder';
  optionGroup?: Maybe<Scalars['String']['output']>;
  part?: Maybe<Scalars['String']['output']>;
  portion?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Array<Maybe<OptionSelectedBuilder>>>;
};

export type SelectedOptionsBuilderInput = {
  optionGroup?: InputMaybe<Scalars['String']['input']>;
  part?: InputMaybe<Scalars['String']['input']>;
  portion?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Array<InputMaybe<OptionSelectedBuilderInput>>>;
};

export type SelectedOptionsInput = {
  part?: InputMaybe<Part>;
  portion?: InputMaybe<PortionQuantity>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SelectedSideOptionsBuilder = {
  __typename?: 'SelectedSideOptionsBuilder';
  optionGroup?: Maybe<Scalars['String']['output']>;
  value?: Maybe<Array<Maybe<SideOptionSelectedBuilder>>>;
};

export type SelectedSideOptionsBuilderInput = {
  optionGroup?: InputMaybe<Scalars['String']['input']>;
  value?: InputMaybe<Array<InputMaybe<SideOptionSelectedBuilderInput>>>;
};

export type SelectedSideOptionsInput = {
  quantity?: InputMaybe<Scalars['Int']['input']>;
  value?: InputMaybe<Scalars['String']['input']>;
};

export type SendCartSourceEventInput = {
  cartSourceEventType: CartSourceEventType;
};

export enum SendType {
  Email = 'EMAIL',
  Sms = 'SMS'
}

export type ServiceHours = {
  __typename?: 'ServiceHours';
  carryout: Array<Maybe<StoreSchedule>>;
  carside: Array<Maybe<StoreSchedule>>;
  deliverToMe: Array<Maybe<StoreSchedule>>;
  delivery: Array<Maybe<StoreSchedule>>;
};

export type ServiceHoursDescription = {
  __typename?: 'ServiceHoursDescription';
  carryout?: Maybe<Scalars['String']['output']>;
  carside?: Maybe<Scalars['String']['output']>;
  deliverToMe?: Maybe<Scalars['String']['output']>;
  delivery?: Maybe<Scalars['String']['output']>;
};

/**  ServiceMethod is used to define the service method of the cart */
export enum ServiceMethod {
  Carryout = 'CARRYOUT',
  Carside = 'CARSIDE',
  Delivery = 'DELIVERY',
  DineIn = 'DINE_IN',
  Hotspot = 'HOTSPOT',
  PickupWindow = 'PICKUP_WINDOW'
}

export type ServiceMethodAvailability = {
  __typename?: 'ServiceMethodAvailability';
  carryout: ServiceMethodProperties;
  carside: ServiceMethodProperties;
  deliverToMe: ServiceMethodProperties;
  delivery: ServiceMethodProperties;
  hotspot: ServiceMethodProperties;
  pickup: ServiceMethodProperties;
};

export type ServiceMethodEstimatedWaitMinutes = {
  __typename?: 'ServiceMethodEstimatedWaitMinutes';
  carryout?: Maybe<MinMax>;
  delivery?: Maybe<MinMax>;
};

export type ServiceMethodProperties = {
  __typename?: 'ServiceMethodProperties';
  isAvailable?: Maybe<Scalars['Boolean']['output']>;
  nextCloseDateTime?: Maybe<Scalars['String']['output']>;
  nextOpenDateTime?: Maybe<Scalars['String']['output']>;
};

export type ServiceMethodType = {
  __typename?: 'ServiceMethodType';
  carryout?: Maybe<CarryoutType>;
  delivery?: Maybe<DeliveryType>;
};

export type Side = {
  __typename?: 'Side';
  code: Scalars['String']['output'];
  description?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
  quantity?: Maybe<Scalars['Int']['output']>;
  tags?: Maybe<SideTags>;
};

export type SideBuilder = {
  __typename?: 'SideBuilder';
  code: Scalars['String']['output'];
  defaultQuantity: Scalars['Int']['output'];
  description?: Maybe<Scalars['String']['output']>;
  name: Scalars['String']['output'];
};

export type SideGroup = {
  __typename?: 'SideGroup';
  displayName: Scalars['String']['output'];
  sides: Array<Maybe<SideBuilder>>;
  type: DisplaySideType;
};

export type SideOptionBuilder = {
  __typename?: 'SideOptionBuilder';
  defaultQuantity?: Maybe<Scalars['Int']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  disclaimerIcons?: Maybe<Array<Maybe<DisclaimerIcon>>>;
  image?: Maybe<Scalars['String']['output']>;
  imageBase?: Maybe<ImageBase>;
  label?: Maybe<Scalars['String']['output']>;
  sugarWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  value?: Maybe<Scalars['String']['output']>;
};

export type SideOptionGroupBuilder = {
  __typename?: 'SideOptionGroupBuilder';
  chargesDescription?: Maybe<Scalars['String']['output']>;
  id?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  legend?: Maybe<Scalars['String']['output']>;
  scroll?: Maybe<Scalars['Boolean']['output']>;
  type?: Maybe<Scalars['String']['output']>;
  values?: Maybe<Array<Maybe<SideOptionBuilder>>>;
  wide?: Maybe<Scalars['Boolean']['output']>;
};

export type SideOptionInput = {
  code: Scalars['String']['input'];
  defaultQuantity?: InputMaybe<Scalars['Int']['input']>;
  quantity: Scalars['Int']['input'];
};

export type SideOptionSelectedBuilder = {
  __typename?: 'SideOptionSelectedBuilder';
  option?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['Int']['output']>;
};

export type SideOptionSelectedBuilderInput = {
  option?: InputMaybe<Scalars['String']['input']>;
  quantity?: InputMaybe<Scalars['Int']['input']>;
};

export type SideTags = {
  __typename?: 'SideTags';
  baseOptionQty?: Maybe<Scalars['String']['output']>;
  cheese?: Maybe<Scalars['Boolean']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  effectiveOn?: Maybe<Scalars['String']['output']>;
  exclusiveGroup?: Maybe<Scalars['String']['output']>;
  ignoreQty?: Maybe<Scalars['Boolean']['output']>;
  meat?: Maybe<Scalars['Boolean']['output']>;
  nonMeat?: Maybe<Scalars['Boolean']['output']>;
  sauce?: Maybe<Scalars['Boolean']['output']>;
  side?: Maybe<Scalars['Boolean']['output']>;
  sugarWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  vege?: Maybe<Scalars['Boolean']['output']>;
  wholeOnly?: Maybe<Scalars['Boolean']['output']>;
};

export type Signup = {
  __typename?: 'Signup';
  /** @deprecated to be removed when clients start calling signup and login separately */
  autoLogin?: Maybe<LoginStatus>;
  customer?: Maybe<Customer>;
  signupClaimMessage?: Maybe<SignupClaimMessage>;
};


export type SignupAutoLoginArgs = {
  rememberMe?: InputMaybe<Scalars['Boolean']['input']>;
  skip?: InputMaybe<Scalars['Boolean']['input']>;
};

export type SignupAndLogin = {
  __typename?: 'SignupAndLogin';
  claimOffer?: Maybe<Scalars['String']['output']>;
  customer?: Maybe<Customer>;
  signupClaimMessage?: Maybe<SignupClaimMessage>;
};


export type SignupAndLoginClaimOfferArgs = {
  cartId: Scalars['String']['input'];
  programName: Scalars['String']['input'];
  skip?: InputMaybe<Scalars['Boolean']['input']>;
  storeId: Scalars['String']['input'];
};

export type SignupClaimMessage = {
  __typename?: 'SignupClaimMessage';
  congratulations?: Maybe<Scalars['String']['output']>;
  enroll?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type SignupInput = {
  age13OrOlder?: InputMaybe<Scalars['Boolean']['input']>;
  agreeToTermsOfUse?: InputMaybe<Scalars['Boolean']['input']>;
  email: Scalars['String']['input'];
  emailOptIn?: InputMaybe<Scalars['Boolean']['input']>;
  enrollmentSourceOrgUri?: InputMaybe<Scalars['String']['input']>;
  enrollmentSourceTag?: InputMaybe<Scalars['String']['input']>;
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  loyalty?: InputMaybe<LoyaltyInput>;
  orderId?: InputMaybe<Scalars['String']['input']>;
  password: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
  smsOptIn?: InputMaybe<Scalars['Boolean']['input']>;
  validatePhone?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Size = {
  __typename?: 'Size';
  code?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
};

export type StJudeDonationTracker = {
  __typename?: 'StJudeDonationTracker';
  footer?: Maybe<Scalars['String']['output']>;
  goalAmount?: Maybe<Scalars['Int']['output']>;
  percentRaised?: Maybe<Scalars['Float']['output']>;
  status?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  totalRaised?: Maybe<Scalars['Float']['output']>;
};

export type StJudeRoundUpPrompt = {
  __typename?: 'StJudeRoundUpPrompt';
  description?: Maybe<Scalars['String']['output']>;
  heading?: Maybe<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  roundUpAlwaysCTA?: Maybe<Scalars['String']['output']>;
  roundUpTodayCTA?: Maybe<Scalars['String']['output']>;
};

export type StJudeThanksAndGivingHomePage = {
  __typename?: 'StJudeThanksAndGivingHomePage';
  componentImage?: Maybe<ComponentImageConfig>;
  componentImageDescriptionMd?: Maybe<Scalars['String']['output']>;
  ctaLabel?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  logoImageUrl?: Maybe<Scalars['String']['output']>;
  stJudeDonationTracker?: Maybe<StJudeDonationTracker>;
  title?: Maybe<Scalars['String']['output']>;
};

export type StJudeThanksAndGivingOcpAndTrackerTile = {
  __typename?: 'StJudeThanksAndGivingOcpAndTrackerTile';
  componentImage?: Maybe<ComponentImageConfig>;
  componentImageDescriptionMd?: Maybe<Scalars['String']['output']>;
  ctaLabel?: Maybe<Scalars['String']['output']>;
  ctaUrl?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  logoImageUrl?: Maybe<Scalars['String']['output']>;
  stJudeDonationTracker?: Maybe<StJudeDonationTracker>;
  title?: Maybe<Scalars['String']['output']>;
};

export type StatusItem = {
  __typename?: 'StatusItem';
  code?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  pulseCode?: Maybe<Scalars['String']['output']>;
  pulseText?: Maybe<Scalars['String']['output']>;
};

/**  statusItemEmailOffer is the object that represents the status of the email offer */
export type StatusItemEmailOffer = {
  __typename?: 'StatusItemEmailOffer';
  /**  code is the code of the status that will say if was successful or not */
  code?: Maybe<Scalars['String']['output']>;
};

/**  StatusType is used to define the status of the cart */
export enum StatusType {
  Abandoned = 'ABANDONED',
  New = 'NEW'
}

export type Step = {
  __typename?: 'Step';
  stepType?: Maybe<StepType>;
  upsellProducts?: Maybe<Array<Maybe<UpsellProduct>>>;
};

export enum StepType {
  Dessert = 'DESSERT',
  Drinks = 'DRINKS',
  Flavor = 'FLAVOR',
  Side = 'SIDE'
}

export type StepUpsell = {
  __typename?: 'StepUpsell';
  stepUpsellType?: Maybe<StepUpsellType>;
  steps?: Maybe<Array<Maybe<Step>>>;
};

export enum StepUpsellType {
  MixAndMatch = 'MIX_AND_MATCH'
}

export type Store = {
  __typename?: 'Store';
  address: Scalars['String']['output'];
  allowCarsideDelivery?: Maybe<Scalars['Boolean']['output']>;
  allowDeliveryOrders?: Maybe<Scalars['Boolean']['output']>;
  city: Scalars['String']['output'];
  distance?: Maybe<Scalars['String']['output']>;
  estimatedWaitMinutes?: Maybe<Scalars['String']['output']>;
  etaMinutes: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  isOpen: Scalars['Boolean']['output'];
  landmark?: Maybe<Scalars['String']['output']>;
  latitude?: Maybe<Scalars['Float']['output']>;
  longitude?: Maybe<Scalars['Float']['output']>;
  openLabel?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  region: Scalars['String']['output'];
  serviceMethods?: Maybe<ServiceMethodType>;
  storeAvailability?: Maybe<StoreAvailability>;
  storeName: Scalars['String']['output'];
  street: Scalars['String']['output'];
};

export type StoreAddress = {
  __typename?: 'StoreAddress';
  city?: Maybe<Scalars['String']['output']>;
  countyName?: Maybe<Scalars['String']['output']>;
  countyNumber?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  street?: Maybe<Scalars['String']['output']>;
  streetName?: Maybe<Scalars['String']['output']>;
  streetNumber?: Maybe<Scalars['String']['output']>;
  unitNumber?: Maybe<Scalars['String']['output']>;
  unitType?: Maybe<Scalars['String']['output']>;
};

export type StoreAlert = {
  __typename?: 'StoreAlert';
  message?: Maybe<Scalars['String']['output']>;
  showAlert?: Maybe<Scalars['Boolean']['output']>;
  type?: Maybe<StoreAlertType>;
};

/**  StoreAlertType is used to define the type of the store alert */
export enum StoreAlertType {
  StoreClosing = 'STORE_CLOSING'
}

export type StoreAlerts = {
  __typename?: 'StoreAlerts';
  carryout?: Maybe<Array<Maybe<StoreAlert>>>;
  carside?: Maybe<Array<Maybe<StoreAlert>>>;
  delivery?: Maybe<Array<Maybe<StoreAlert>>>;
  pickup?: Maybe<Array<Maybe<StoreAlert>>>;
};

export type StoreAvailability = {
  __typename?: 'StoreAvailability';
  allowFutureOrder?: Maybe<Scalars['Boolean']['output']>;
  holidays: Array<Maybe<HolidaysSchedule>>;
  hours: Array<Maybe<StoreSchedule>>;
  isNextOpenTimeWithinFutureOrderLimit?: Maybe<Scalars['Boolean']['output']>;
  nextCloseDateTime?: Maybe<Scalars['String']['output']>;
  nextOpenDateTime?: Maybe<Scalars['String']['output']>;
  serviceHours: ServiceHours;
  serviceHoursDescription?: Maybe<ServiceHoursDescription>;
  serviceMethodAvailability: ServiceMethodAvailability;
  timeZoneCode: Scalars['String']['output'];
};

export type StoreByIdInput = {
  storeId?: InputMaybe<Scalars['String']['input']>;
};

export type StoreCoordinates = {
  __typename?: 'StoreCoordinates';
  storeLatitude?: Maybe<Scalars['String']['output']>;
  storeLongitude?: Maybe<Scalars['String']['output']>;
};

export type StoreCoordinatesFilterInput = {
  latitude: Scalars['String']['input'];
  longitude: Scalars['String']['input'];
};

export type StoreFilterInput = {
  byStoreId?: InputMaybe<StoreByIdInput>;
};

export type StoreFutureAvailability = {
  __typename?: 'StoreFutureAvailability';
  date?: Maybe<Scalars['String']['output']>;
  interval?: Maybe<Scalars['String']['output']>;
  intervals?: Maybe<Array<Maybe<IntervalAvailability>>>;
  now?: Maybe<IntervalAvailability>;
  storeId?: Maybe<Scalars['String']['output']>;
};

export type StoreProfile = {
  __typename?: 'StoreProfile';
  acceptableCreditCards?: Maybe<Array<Maybe<CardType>>>;
  acceptablePaymentTypes?: Maybe<Array<Maybe<PaymentType>>>;
  acceptableTipPaymentTypes?: Maybe<Array<Maybe<PaymentType>>>;
  address?: Maybe<Scalars['String']['output']>;
  alerts?: Maybe<StoreAlerts>;
  allowCarryoutOrders?: Maybe<Scalars['Boolean']['output']>;
  allowCarsideDelivery?: Maybe<Scalars['Boolean']['output']>;
  allowDeliveryOrders?: Maybe<Scalars['Boolean']['output']>;
  allowDineInOrders?: Maybe<Scalars['Boolean']['output']>;
  carsideTippingEnabled?: Maybe<Scalars['Boolean']['output']>;
  cashLimit?: Maybe<Scalars['Float']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  customerCloseWarningMinutes?: Maybe<Scalars['Int']['output']>;
  defaultErrorMessage?: Maybe<Scalars['String']['output']>;
  deliveryFeeNotice?: Maybe<Scalars['String']['output']>;
  estimatedWaitMinutes?: Maybe<Scalars['String']['output']>;
  etaMinutes?: Maybe<Scalars['Int']['output']>;
  hoursDescription?: Maybe<Scalars['String']['output']>;
  id: Scalars['String']['output'];
  isOpen?: Maybe<Scalars['Boolean']['output']>;
  /**  isSaltWarningEnabled is a boolean that indicates if the sodium alert will be displayed for qualified products */
  isSaltWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  isSugarWarningEnabled?: Maybe<Scalars['Boolean']['output']>;
  isTippingAllowedAtCheckout?: Maybe<Scalars['Boolean']['output']>;
  landmark?: Maybe<Scalars['String']['output']>;
  locationInfo?: Maybe<Scalars['String']['output']>;
  market?: Maybe<Scalars['String']['output']>;
  minimumDeliveryOrderAmount?: Maybe<Scalars['Float']['output']>;
  openLabel?: Maybe<Scalars['String']['output']>;
  phone?: Maybe<Scalars['String']['output']>;
  postalCode?: Maybe<Scalars['String']['output']>;
  rawPaymentGateway?: Maybe<Scalars['String']['output']>;
  region?: Maybe<Scalars['String']['output']>;
  saltWarningInfo?: Maybe<SaltWarningInfo>;
  serviceMethodEstimatedWaitMinutes?: Maybe<ServiceMethodEstimatedWaitMinutes>;
  singleUsePlastic?: Maybe<Scalars['Boolean']['output']>;
  storeAsOfTime?: Maybe<Scalars['String']['output']>;
  storeAvailability?: Maybe<StoreAvailability>;
  storeCoordinates?: Maybe<StoreCoordinates>;
  storeName?: Maybe<Scalars['String']['output']>;
  streetName?: Maybe<Scalars['String']['output']>;
  sugarWarningInfo?: Maybe<SugarWarningInfo>;
};

export type StoreSchedule = {
  __typename?: 'StoreSchedule';
  hoursRanges: Array<Maybe<HoursRange>>;
  scheduleDay: Scalars['String']['output'];
};

export type StoresByPlaceIdOutput = {
  __typename?: 'StoresByPlaceIdOutput';
  customerLocation?: Maybe<CustomerLocation>;
  stores?: Maybe<Array<Maybe<Store>>>;
};

export type StoresByProximityInput = {
  city?: InputMaybe<Scalars['String']['input']>;
  postalCode?: InputMaybe<Scalars['String']['input']>;
  serviceMethod: ServiceMethod;
  state?: InputMaybe<Scalars['String']['input']>;
  street?: InputMaybe<Scalars['String']['input']>;
};

export type StoresFilterInput = {
  byProximity?: InputMaybe<StoresByProximityInput>;
};

export type StoresInformation = {
  __typename?: 'StoresInformation';
  address?: Maybe<StoreAddress>;
  stores?: Maybe<Array<Maybe<Store>>>;
};

export type SugarWarningInfo = {
  __typename?: 'SugarWarningInfo';
  city?: Maybe<Scalars['String']['output']>;
  disclaimer?: Maybe<Scalars['String']['output']>;
  drinkDisclaimer?: Maybe<Scalars['String']['output']>;
  icon?: Maybe<Scalars['Boolean']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  preIconText?: Maybe<Scalars['String']['output']>;
};

/**  SummaryCharges is the object that represents the summary of the charges */
export type SummaryCharges = {
  __typename?: 'SummaryCharges';
  /**  details are the details of the charges */
  details?: Maybe<Array<Maybe<SummaryChargesDetails>>>;
  /**  subtotal is the Food and Beverage charges */
  subtotal: Scalars['Float']['output'];
  /**  total is the total of the charges */
  total: Scalars['Float']['output'];
  /**  youSaved is the total amount of discounts of all deals of an order */
  youSaved?: Maybe<Scalars['Float']['output']>;
};

/**  SummaryChargesDetails is the object that represents the details of the charges */
export type SummaryChargesDetails = {
  __typename?: 'SummaryChargesDetails';
  /**  name is the label of the charge */
  name?: Maybe<Scalars['String']['output']>;
  /**  value is the amount of the charge */
  value: Scalars['Float']['output'];
};

/**  SurchargeLevies is the object that represents the surcharge levies of the cart */
export type SurchargeLevies = {
  __typename?: 'SurchargeLevies';
  /**  exempt is the exempt of the surcharge */
  exempt?: Maybe<Scalars['Float']['output']>;
  /**  levies are the levies of the surcharge */
  levies?: Maybe<Array<Maybe<TaxCharge>>>;
  /**  total is the total of the surcharge */
  total?: Maybe<Scalars['Float']['output']>;
};

export type SurchargeLeviesInput = {
  exempt?: InputMaybe<Scalars['Float']['input']>;
  levies?: InputMaybe<Array<InputMaybe<TaxChargeInput>>>;
  total?: InputMaybe<Scalars['Float']['input']>;
};

/**  TaxCharge is the object that represents the tax charge of the cart */
export type TaxCharge = {
  __typename?: 'TaxCharge';
  /**  code is the code of the tax */
  code?: Maybe<Scalars['String']['output']>;
  /**  exempt is the exempt of the tax */
  exempt?: Maybe<Scalars['Float']['output']>;
  /**  fee is the fee of the tax */
  fee?: Maybe<Scalars['Float']['output']>;
};

export type TaxChargeInput = {
  code?: InputMaybe<Scalars['String']['input']>;
  exempt?: InputMaybe<Scalars['Float']['input']>;
  fee?: InputMaybe<Scalars['Float']['input']>;
};

/**  TaxChargeSummary is the object that represents the summary of the taxes */
export type TaxChargeSummary = {
  __typename?: 'TaxChargeSummary';
  /**  code is the code of the tax */
  code?: Maybe<Scalars['String']['output']>;
  /**  exempt is the exempt of the tax */
  exempt?: Maybe<Scalars['Float']['output']>;
  /**  total is the total of the tax */
  total?: Maybe<Scalars['Float']['output']>;
};

export type TaxChargeSummaryInput = {
  code?: InputMaybe<Scalars['String']['input']>;
  exempt?: InputMaybe<Scalars['Float']['input']>;
  total?: InputMaybe<Scalars['Float']['input']>;
};

/**  TaxExemption is the object that represents the tax exemption of the cart */
export type TaxExemption = {
  __typename?: 'TaxExemption';
  /**  id of the tax exemption */
  id?: Maybe<Scalars['String']['output']>;
  /**  name is the name of the tax exemption */
  name?: Maybe<Scalars['String']['output']>;
  /**  source is the source of the tax exemption */
  source?: Maybe<Scalars['String']['output']>;
  /**  taxId is the id of the tax */
  taxId?: Maybe<Scalars['String']['output']>;
};

export type TaxExemptionInput = {
  id?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  source?: InputMaybe<Scalars['String']['input']>;
  taxId?: InputMaybe<Scalars['String']['input']>;
};

export type TaxesInfo = {
  __typename?: 'TaxesInfo';
  exempt: Scalars['Float']['output'];
  taxes?: Maybe<Array<Maybe<LevyEntity>>>;
  total: Scalars['Float']['output'];
};

export type TaxesInfoInput = {
  exempt: Scalars['Float']['input'];
  taxes?: InputMaybe<Array<InputMaybe<LevyEntityInput>>>;
  total: Scalars['Float']['input'];
};

/**  content of term to present when request by mobile */
export type Term = {
  __typename?: 'Term';
  content: Scalars['String']['output'];
};

export type Tiles = {
  __typename?: 'Tiles';
  collection?: Maybe<Scalars['String']['output']>;
  item?: Maybe<TilesItem>;
  sort?: Maybe<Scalars['Int']['output']>;
};

export enum TilesComponent {
  FeaturedDeals = 'FEATURED_DEALS',
  HomeBottom = 'HOME_BOTTOM',
  HomeTop = 'HOME_TOP',
  Modal = 'MODAL',
  NationalDeals = 'NATIONAL_DEALS'
}

export type TilesItem = {
  __typename?: 'TilesItem';
  categoryCode?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  price?: Maybe<Scalars['String']['output']>;
  productCode?: Maybe<Scalars['String']['output']>;
  productName?: Maybe<Scalars['String']['output']>;
  tileName?: Maybe<Scalars['String']['output']>;
  translations?: Maybe<Array<Maybe<CampaignTranslation>>>;
};

/**  Timing is the object that represents the timing of the cart */
export type Timing = {
  __typename?: 'Timing';
  timeWanted?: Maybe<Scalars['String']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};

/**  TimingInput is used to define witch type of timing the cart will have */
export type TimingInput = {
  timeWanted?: InputMaybe<Scalars['String']['input']>;
  type: TimingType;
};

/**  TimingType is used to define the timing of the cart */
export enum TimingType {
  Asap = 'ASAP',
  Wanted = 'WANTED'
}

/**  tip data to present at checkout */
export type TipData = {
  __typename?: 'TipData';
  /** array of amounts expected to present if order is less than threshold */
  amount: Array<Maybe<Scalars['Int']['output']>>;
  /** maxium percentage allowed to user input on custom tip */
  maxPercentage: Scalars['Int']['output'];
  /** array of percentages expected to present */
  percentages: Array<Maybe<Scalars['Int']['output']>>;
  /** threshold to check if we present percentages or amounts */
  threshold: Scalars['Int']['output'];
};

export enum TokenType {
  Aci = 'ACI',
  Cybersource = 'CYBERSOURCE'
}

export type TokenizeTemplate = {
  __typename?: 'TokenizeTemplate';
  canSave?: Maybe<Scalars['Boolean']['output']>;
  enabled?: Maybe<Scalars['Boolean']['output']>;
  request?: Maybe<TokenizeTemplateDetail>;
  tokenType?: Maybe<TokenType>;
};

export type TokenizeTemplateDetail = {
  __typename?: 'TokenizeTemplateDetail';
  body?: Maybe<Scalars['String']['output']>;
  headers?: Maybe<Array<Maybe<Header>>>;
  method?: Maybe<Scalars['String']['output']>;
  uri?: Maybe<Scalars['String']['output']>;
};

export type TokenizeTemplateInput = {
  cardType: CardType;
  client?: InputMaybe<Scalars['String']['input']>;
  failureTokenType: TokenType;
  retryCount: Scalars['Int']['input'];
  storeId: Scalars['String']['input'];
};

export type Topping = {
  __typename?: 'Topping';
  availableAreas?: Maybe<Scalars['String']['output']>;
  availableWeights?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  code?: Maybe<Scalars['String']['output']>;
  defaultPortion?: Maybe<PortionQuantity>;
  isDefault?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sortSeq?: Maybe<Scalars['Int']['output']>;
  tags?: Maybe<SideTags>;
};

export type ToppingBuilder = {
  __typename?: 'ToppingBuilder';
  code?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  part?: Maybe<Part>;
  portion?: Maybe<Portion>;
  selected?: Maybe<Scalars['Boolean']['output']>;
  tags?: Maybe<SideTags>;
};

export type TrackerCarsideOrder = {
  __typename?: 'TrackerCarsideOrder';
  autoCheckInEnabled?: Maybe<Scalars['Boolean']['output']>;
  autoCheckedIn?: Maybe<Scalars['Boolean']['output']>;
  customerStillWaiting?: Maybe<Scalars['Boolean']['output']>;
  orderPlacement?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['String']['output']>;
};

export type TrackerOrderState = {
  __typename?: 'TrackerOrderState';
  driver?: Maybe<Employee>;
  eventHistory?: Maybe<Array<Maybe<EventHistory>>>;
  manager?: Maybe<Employee>;
  orderNumber?: Maybe<Scalars['String']['output']>;
  pricing?: Maybe<Pricing>;
  serviceMethod?: Maybe<Scalars['String']['output']>;
  storeId?: Maybe<Scalars['String']['output']>;
};

export enum TypeOfTerms {
  TermsAndConditions = 'TERMS_AND_CONDITIONS',
  TermsOfUse = 'TERMS_OF_USE'
}

export type UpdateCardInput = {
  /**  The type of credit card, indicating the brand (e.g., MasterCard, Visa). */
  cardType: CardType;
  /**  The expiration date of the credit card, formatted as MM/YY. */
  expiration: Scalars['String']['input'];
  /**  Indicates whether the card should be marked as default in the customer profile. */
  isDefault: Scalars['Boolean']['input'];
  /**  The last four digits of the credit card number. */
  lastFour: Scalars['String']['input'];
  /**  A nickname for the credit card, allowing users to identify it easily. */
  nickName?: InputMaybe<Scalars['String']['input']>;
  /**  The postal code associated with the billing address of the credit card. */
  postalCode: Scalars['String']['input'];
  /**  The security code (CVV) of the credit card. */
  securityCode?: InputMaybe<Scalars['String']['input']>;
  /**  Token representing the encrypted credit card number. */
  token?: InputMaybe<Scalars['String']['input']>;
};

export type UpdateCartProductInput = {
  cartId: Scalars['String']['input'];
  cartProduct: AddToCartInput;
  cartProductId: Scalars['String']['input'];
  dealFilter?: InputMaybe<DealFilterInput>;
  forceRemoveDeal?: InputMaybe<Scalars['Boolean']['input']>;
  storeId: Scalars['String']['input'];
};

export type UpdateContactInfoInput = {
  email: Scalars['String']['input'];
  firstName: Scalars['String']['input'];
  lastName: Scalars['String']['input'];
  phone: Scalars['String']['input'];
  phoneExtension?: InputMaybe<Scalars['String']['input']>;
};

/**  updateDeliveryInput is used to update the delivery information of the cart */
export type UpdateDeliveryInput = {
  /**  cartId is the cart that the delivery information will be updated */
  cartId: Scalars['String']['input'];
  /**  instructions is the delivery instructions */
  instructions: Scalars['String']['input'];
  /**  storeId is the store of the cart that the delivery information will be updated */
  storeId: Scalars['String']['input'];
};

/**  updateServiceMethodInput is used to update the service method of the cart */
export type UpdateServiceMethodInput = {
  /**  cartId is the cart that the service method will be updated */
  cartId: Scalars['String']['input'];
  /**  serviceMethod is the new service method of the cart */
  serviceMethod: ServiceMethod;
  /**  storeId is the store of the cart that the service method will be updated */
  storeId: Scalars['String']['input'];
};

export type Upsell = {
  __typename?: 'Upsell';
  acceptMessage?: Maybe<Scalars['String']['output']>;
  denyMessage?: Maybe<Scalars['String']['output']>;
  imageBase?: Maybe<ImageBase>;
  message?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
  upsellIds?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type UpsellDeal = {
  __typename?: 'UpsellDeal';
  code: Scalars['String']['output'];
  priceInfo: Scalars['String']['output'];
  productQty: Scalars['String']['output'];
  virtualCode: Scalars['String']['output'];
};

export type UpsellForOrder = {
  __typename?: 'UpsellForOrder';
  callout?: Maybe<Scalars['String']['output']>;
  calloutInProgress?: Maybe<Scalars['String']['output']>;
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  componentImagesConfigDescriptionMd?: Maybe<Scalars['String']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  descriptionMd?: Maybe<Scalars['String']['output']>;
  donationDescriptionBreakdownMd?: Maybe<Scalars['String']['output']>;
  donationDescriptionMd?: Maybe<Scalars['String']['output']>;
  headerTitle?: Maybe<Scalars['String']['output']>;
  negativeCallout?: Maybe<Scalars['String']['output']>;
  stJudeDonationTracker?: Maybe<StJudeDonationTracker>;
  subTitle?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<CategoryTags>;
  title?: Maybe<Scalars['String']['output']>;
  upsellProducts?: Maybe<Array<Maybe<WaterfallUpsellProduct>>>;
  upsellType?: Maybe<Scalars['String']['output']>;
};

export type UpsellInput = {
  productCode: Scalars['String']['input'];
  selectedBase?: InputMaybe<Scalars['String']['input']>;
  selectedOptions?: InputMaybe<Array<InputMaybe<SelectedOptionsBuilderInput>>>;
  storeId?: InputMaybe<Scalars['String']['input']>;
};

export type UpsellProduct = {
  __typename?: 'UpsellProduct';
  code?: Maybe<Scalars['String']['output']>;
  heroType?: Maybe<Scalars['String']['output']>;
  imageBase?: Maybe<ImageBase>;
  imageCode?: Maybe<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['String']['output']>;
  productInstanceId?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  tileType?: Maybe<Scalars['String']['output']>;
  upsellQuantity?: Maybe<Scalars['Int']['output']>;
};

export type UpsellProductVariant = {
  __typename?: 'UpsellProductVariant';
  code?: Maybe<Scalars['String']['output']>;
  defaultSides?: Maybe<Array<Maybe<UpsellVariantDefaultSides>>>;
  key?: Maybe<Scalars['Int']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  price?: Maybe<Scalars['String']['output']>;
  priority?: Maybe<Scalars['Int']['output']>;
  shortName?: Maybe<Scalars['String']['output']>;
  sizeCode?: Maybe<Scalars['String']['output']>;
};

export type UpsellVariantDefaultSides = {
  __typename?: 'UpsellVariantDefaultSides';
  code?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  quantity?: Maybe<Scalars['Int']['output']>;
};

export type ValidationMessage = {
  __typename?: 'ValidationMessage';
  primary?: Maybe<Scalars['String']['output']>;
  text?: Maybe<Scalars['String']['output']>;
  title?: Maybe<Scalars['String']['output']>;
};

export type ValidationResult = {
  __typename?: 'ValidationResult';
  errorCode?: Maybe<Scalars['String']['output']>;
  message?: Maybe<Scalars['String']['output']>;
  result: Scalars['Boolean']['output'];
};

export type Variant = {
  __typename?: 'Variant';
  baseCode?: Maybe<Scalars['String']['output']>;
  code: Scalars['String']['output'];
  cookingInstructions?: Maybe<Array<Maybe<CookingInstruction>>>;
  defaultSides?: Maybe<Array<Maybe<Side>>>;
  defaultToppings?: Maybe<Array<Maybe<Topping>>>;
  isPresent?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  sizeCode?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<VariantTags>;
};

export type VariantTags = {
  __typename?: 'VariantTags';
  hideOptions?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  maxOptionQty?: Maybe<Scalars['String']['output']>;
  maxSauceQty?: Maybe<Scalars['String']['output']>;
  warnAfterOptionQty?: Maybe<Scalars['String']['output']>;
};

export type Vehicle = {
  __typename?: 'Vehicle';
  color?: Maybe<Scalars['String']['output']>;
  isDefault?: Maybe<Scalars['Boolean']['output']>;
  make?: Maybe<Scalars['String']['output']>;
  model?: Maybe<Scalars['String']['output']>;
  preferredLocation?: Maybe<Scalars['String']['output']>;
};

/**  VehicleInfoInput is used to define the vehicle information of the person depending on the service method */
export type VehicleInfoInput = {
  /**  cellPhone is the cell phone of the person */
  cellPhone?: InputMaybe<Scalars['String']['input']>;
  /**  color of the car */
  color?: InputMaybe<Scalars['String']['input']>;
  /**  make of the car */
  make?: InputMaybe<Scalars['String']['input']>;
  /**  model of the car */
  model?: InputMaybe<Scalars['String']['input']>;
  /**  orderPlacement is the order placement of the person */
  orderPlacement?: InputMaybe<Scalars['String']['input']>;
  /**  saveVehicleInfo is a boolean that defines if the vehicle information will be saved */
  saveVehicleInfo?: InputMaybe<Scalars['Boolean']['input']>;
};

export type VehicleMake = {
  __typename?: 'VehicleMake';
  id?: Maybe<Scalars['String']['output']>;
  make?: Maybe<Scalars['String']['output']>;
};

/**  VehicleOptions is the object that represents the vehicle options */
export type VehicleOptions = {
  __typename?: 'VehicleOptions';
  /**  colors is the list of colors */
  colors?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
  /**  makes is the list of makes */
  makes?: Maybe<Array<Maybe<VehicleMake>>>;
  /**  preferredLocations is the list of preferred locations */
  preferredLocations?: Maybe<Array<Maybe<Scalars['String']['output']>>>;
};

export type WalletInfo = {
  __typename?: 'WalletInfo';
  backingCardNumber?: Maybe<Scalars['String']['output']>;
  backingCardType?: Maybe<Scalars['String']['output']>;
  token?: Maybe<Scalars['String']['output']>;
};

export type WalletInfoInput = {
  backingCardNumber?: InputMaybe<Scalars['String']['input']>;
  backingCardType?: InputMaybe<Scalars['String']['input']>;
  cashAppCustomerId?: InputMaybe<Scalars['String']['input']>;
  deviceData?: InputMaybe<Scalars['String']['input']>;
  paypalEmail?: InputMaybe<Scalars['String']['input']>;
  postalCode?: InputMaybe<Scalars['String']['input']>;
  session?: InputMaybe<Scalars['String']['input']>;
  token?: InputMaybe<Scalars['String']['input']>;
  validationUrl?: InputMaybe<Scalars['String']['input']>;
  venmoEmail?: InputMaybe<Scalars['String']['input']>;
};

export type WalletValidationResponse = {
  __typename?: 'WalletValidationResponse';
  displayName?: Maybe<Scalars['String']['output']>;
  domainName?: Maybe<Scalars['String']['output']>;
  epochTimestamp?: Maybe<Scalars['Long']['output']>;
  expiresAt?: Maybe<Scalars['Long']['output']>;
  merchantIdentifier?: Maybe<Scalars['String']['output']>;
  merchantSessionIdentifier?: Maybe<Scalars['String']['output']>;
  nonce?: Maybe<Scalars['String']['output']>;
  operationalAnalyticsIdentifier?: Maybe<Scalars['String']['output']>;
  pspId?: Maybe<Scalars['String']['output']>;
  retries?: Maybe<Scalars['Int']['output']>;
  signature?: Maybe<Scalars['String']['output']>;
  tokenType?: Maybe<Scalars['String']['output']>;
};

export type WaterfallUpsellProduct = {
  __typename?: 'WaterfallUpsellProduct';
  callout?: Maybe<Scalars['String']['output']>;
  calloutInProgress?: Maybe<Scalars['String']['output']>;
  code?: Maybe<Scalars['String']['output']>;
  componentImagesConfig?: Maybe<Array<Maybe<ComponentImageConfig>>>;
  fixedPosition?: Maybe<Scalars['Boolean']['output']>;
  heroType?: Maybe<Scalars['String']['output']>;
  imageBase?: Maybe<ImageBase>;
  imageCode?: Maybe<Scalars['String']['output']>;
  imageUrl?: Maybe<Scalars['String']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  path?: Maybe<Scalars['String']['output']>;
  productId?: Maybe<Scalars['String']['output']>;
  productInstanceId?: Maybe<Scalars['String']['output']>;
  productType?: Maybe<Scalars['String']['output']>;
  tileType?: Maybe<Scalars['String']['output']>;
  upsellQuantity?: Maybe<Scalars['Int']['output']>;
  variants?: Maybe<Array<Maybe<UpsellProductVariant>>>;
};

export type Boolean_Filter_Operators = {
  _eq?: InputMaybe<Scalars['Boolean']['input']>;
};

export type EstimatedReadyTime = {
  __typename?: 'estimatedReadyTime';
  lowerBound?: Maybe<Scalars['String']['output']>;
  middleBound?: Maybe<Scalars['String']['output']>;
  upperBound?: Maybe<Scalars['String']['output']>;
};

export type Language_Filter = {
  code?: InputMaybe<String_Filter_Operators>;
};

export type Markets_Filter = {
  id?: InputMaybe<String_Filter_Operators>;
};

export enum MatchCodeType {
  Exact = 'EXACT',
  Loose = 'LOOSE',
  Strict = 'STRICT'
}

export type String_Filter_Operators = {
  _eq?: InputMaybe<Scalars['String']['input']>;
  _null?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Vehicle_Colors_Filter = {
  dcd?: InputMaybe<Boolean_Filter_Operators>;
  market?: InputMaybe<Markets_Filter>;
};

export type Vehicle_Colors_Translations_Filter = {
  languages_code?: InputMaybe<Language_Filter>;
};

/**
 *  For these schemas you may find how they look like by loading all directus schema through postman:
 *  Go to "File -> New.. -> GraphQL -> then fill up with the directus url(i.e: https://chimera-qa.directus.app/graphql/)
 *  For more information you can find here: https://www.restack.io/docs/directus-knowledge-directus-api-filter-guide
 */
export type Vehicle_Makes_Filter = {
  dcd?: InputMaybe<Boolean_Filter_Operators>;
  id?: InputMaybe<String_Filter_Operators>;
};

export type Vehicle_Preferred_Locations_Filter = {
  dcd?: InputMaybe<Boolean_Filter_Operators>;
  market?: InputMaybe<Markets_Filter>;
};

export type Vehicle_Preferred_Locations_Translations_Filter = {
  languages_code?: InputMaybe<Language_Filter>;
};
