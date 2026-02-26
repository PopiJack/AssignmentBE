import express from 'express'
import { merchants, customers, stampCards } from './data/data.ts'
import cors from 'cors'

const app = express()
app.use(express.json())

app.use(cors({
    origin: 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
}))

const PORT = 5001

app.get('/merchants/:merchantId/customers/:customerId/card', (req, res) => {
    const { merchantId, customerId } = req.params
    const merchant = Object.keys(stampCards).find((merchant) => merchant === merchantId)

    if (!merchant) {
        return res
            .status(404)
            .json({ success: false, msg: `No mercahnt with id: ${merchantId}`})
    }

    const merchantName = merchants[merchant].name
    const stampsRequired = merchants[merchant].stampsRequired

    const customer = stampCards[merchant].find((customer) => customer.customerId === customerId)

    if (!customer) {
        return res
            .json({ currentStamps: 0 })
    }

    const customerName = customers[customer.customerId].name
    const currentStamps = customer.count

    const rewardAvailable = currentStamps >= stampsRequired ? true : false
    
    res.status(200).json({ merchantName, customerName, currentStamps, stampsRequired, rewardAvailable})
})

app.post('/merchants/:merchantId/customers/:customerId/stamps', (req, res) => {
    const { merchantId, customerId } = req.params
    const { count } = req.body

    if (!(Number.isInteger(count)) || Number(count) < 0 || !count) {
        return res
                .status(400)
                .json({ success: false, msg: `Invalid input`})
    }
    
    
    const merchant = Object.keys(stampCards).find((merchant) => merchant === merchantId)

    if (!merchant) {
        return res
            .status(404)
            .json({ success: false, msg: `No mercahnt with id: ${merchantId}`})
    }

    const customer = stampCards[merchant].find((customer) => customer.customerId === customerId)

    if (!customer) {
        return res
            .status(404)
            .json({ success: false, msg: `No customer with id: ${customerId}`})
    }

    const newCustomerCount = stampCards[merchant].map((customer) => {
        if (customer.customerId === customerId) {
            const newCount = customer.count + Number(count)
            return { ...customer, count: newCount}
        }

        return customer
    })

    stampCards[merchant].splice(0, stampCards[merchant].length, ...newCustomerCount)

    res.status(200).json({ success: true, data: stampCards})
})

app.listen(PORT, () => {
    console.log(`site is accessible on http://localhost:${PORT}`)
})