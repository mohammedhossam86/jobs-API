const Jobs = require('../models/Job')
const { StatusCodes } = require('http-status-codes');
const Errors = require('../errors/index');

const getAllJobs = async (req, res) => {
    req.body.createdBy = req.user.userId
    const job = await Jobs.find({createdBy: req.body.createdBy}).sort('createdAt')
    res.status(StatusCodes.OK).json({job, count: job.length})
}

const getJob = async (req, res) => {
    const {user:{userId},params:{id:jobId}} = req
    const job = await Jobs.findOne({_id:jobId , createdBy:userId})
    if (!job)
    {
        throw new Errors.NotFoundError('No task with this id')
    }
    res.status(StatusCodes.OK).json({job})
}

const createJob = async (req, res) => {
    // console.log('kkkkkk');
    req.body.createdBy = req.user.userId
    const task = await Jobs.create(req.body)
    res.status(StatusCodes.CREATED).json({task})

}

const updateJob = async (req, res) => {
    const {user:{userId},params:{id:jobId}} = req
    if (!req.body.company || !req.body.position)
    {
        throw new Errors.BadRequestError('Company or position isnt provided')
    }
    const job = await Jobs.findOneAndUpdate({ _id: jobId, createdBy: userId }, req.body, {
        new: true,
        runValidators:true
    })  
    if (!job)
    {
        throw new Errors.NotFoundError('No task with this id')
    }
    res.status(StatusCodes.OK).json({job})
    
}

const deleteJob = async (req, res) => {
    const {user:{userId},params:{id:jobId}} = req
    const job = await Jobs.findOneAndDelete({_id:jobId , createdBy:userId})
    if (!job)
    {
        throw new Errors.NotFoundError('No task with this id')
    }
    res.status(StatusCodes.OK).json({job})
}

module.exports = {
  getJob,
  updateJob,
  deleteJob,
  getAllJobs,
  createJob
}