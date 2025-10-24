import { Router } from "express";
import * as  service from './service/log.service.js'

const logController=Router();

logController.post('/add/:bookId',service.addLog)


export default logController;