import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID ={
    'seeker_pro': 'price_1TgPc7HvP3LTxz4rAdvY3HDL',
    'seeker_premium': 'price_1TgSuMHvP3LTxz4r6LPoyWVC',
    'recruiter_growth': 'price_1TgT42HvP3LTxz4rWdQ23pfx',
    'recruiter_enterprise': 'price_1TgT5AHvP3LTxz4reJwiwy9B'
}