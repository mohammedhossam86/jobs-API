const mongoose = require('mongoose')

const jobschema = new mongoose.Schema({
    company: {
        type: String,
        required: [ true, 'please provide company name'],
        minlenght: 50,
    },
    position: {
        type: String,
        required: [true, 'please provide position'],
        maxlenght: 50
    },
    status: {
        type: String,
        enum: ['pending', 'intervirew', 'declined'],
        defult: 'pending'
        
    },
    createdBy: {
        type: mongoose.Types.ObjectId,
        ref: 'User',
        required:[true,'please provide user']
    }
}, { timestamps: true })

module.exports = mongoose.model('Job',jobschema)