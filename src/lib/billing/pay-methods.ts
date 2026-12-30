/** The ways to pay on the payment partner's page, written the way each brand writes itself, so never translated. */
export const CARD_METHODS = ["Visa", "Mastercard"] as const;
/** Iraqi wallets and bank accounts: only someone in Iraq can use them, so only they are shown them. */
export const IRAQI_WALLET_METHODS = ["Super Qi", "ZainCash", "FIB"] as const;
/** The brand's own name, never translated; only listed while Binance Pay is offered to this visitor. */
export const BINANCE_PAY_METHOD = "Binance Pay";
/** What the card button on a Binance Pay order sends with the checkout, so its presses can be counted. */
export const BINANCE_ORDER_CARD_SOURCE = "binance_order_card";
/** The brand's own name, never translated; only listed while Vodafone Cash is offered to this visitor (Egypt). */
export const EGYPT_WALLET_METHOD = "Vodafone Cash";
