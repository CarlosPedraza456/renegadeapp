import { describe, it, expect } from 'vitest'

interface CreateCardOrderDeposit {
  status: string
  checkout_page_url: string
  data: {
    order_id: string
    user_id: string
    txs: any[]
    order_amount: number
    total_fiat_amount: number
    fiat_currency: string
  }
  address: string
  memo: number
  crypto_currency_name: string
  crypto_currency_amount: number
}

describe('CreateCardOrderDeposit', () => {
  it('should create a CreateCardOrderDeposit object with provided values', () => {
    const createCardOrderDepositData: CreateCardOrderDeposit = {
      status: 'pending',
      checkout_page_url: 'https://checkout.example.com',
      data: {
        order_id: '123',
        user_id: 'user_123',
        txs: [],
        order_amount: 100,
        total_fiat_amount: 100,
        fiat_currency: 'USD'
      },
      address: '0x123456789abcdef',
      memo: 123456,
      crypto_currency_name: 'BTC',
      crypto_currency_amount: 0.01
    }

    expect(createCardOrderDepositData.status).toBe('pending')
    expect(createCardOrderDepositData.checkout_page_url).toBe('https://checkout.example.com')
    expect(createCardOrderDepositData.data.order_id).toBe('123')
    expect(createCardOrderDepositData.data.user_id).toBe('user_123')
    expect(createCardOrderDepositData.data.txs).toEqual([])
    expect(createCardOrderDepositData.data.order_amount).toBe(100)
    expect(createCardOrderDepositData.data.total_fiat_amount).toBe(100)
    expect(createCardOrderDepositData.data.fiat_currency).toBe('USD')
    expect(createCardOrderDepositData.address).toBe('0x123456789abcdef')
    expect(createCardOrderDepositData.memo).toBe(123456)
    expect(createCardOrderDepositData.crypto_currency_name).toBe('BTC')
    expect(createCardOrderDepositData.crypto_currency_amount).toBe(0.01)
  })

  it('should create a CreateCardOrderDeposit object with default values', () => {
    const createCardOrderDepositData: CreateCardOrderDeposit = {
      status: '',
      checkout_page_url: '',
      data: {
        order_id: '',
        user_id: '',
        txs: [],
        order_amount: 0,
        total_fiat_amount: 0,
        fiat_currency: ''
      },
      address: '',
      memo: 0,
      crypto_currency_name: '',
      crypto_currency_amount: 0
    }

    expect(createCardOrderDepositData.status).toBe('')
    expect(createCardOrderDepositData.checkout_page_url).toBe('')
    expect(createCardOrderDepositData.data.order_id).toBe('')
    expect(createCardOrderDepositData.data.user_id).toBe('')
    expect(createCardOrderDepositData.data.txs).toEqual([])
    expect(createCardOrderDepositData.data.order_amount).toBe(0)
    expect(createCardOrderDepositData.data.total_fiat_amount).toBe(0)
    expect(createCardOrderDepositData.data.fiat_currency).toBe('')
    expect(createCardOrderDepositData.address).toBe('')
    expect(createCardOrderDepositData.memo).toBe(0)
    expect(createCardOrderDepositData.crypto_currency_name).toBe('')
    expect(createCardOrderDepositData.crypto_currency_amount).toBe(0)
  })
})
