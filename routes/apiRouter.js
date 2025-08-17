import express from 'express'
import { getAllData } from '../controllers/getalldata.js'
import { getDataByPathParams} from '../controllers/getDataByPathParams.js'

export const apiRouter=express.Router()

apiRouter.get('/',getAllData)

apiRouter.get('/:field/:term',getDataByPathParams)