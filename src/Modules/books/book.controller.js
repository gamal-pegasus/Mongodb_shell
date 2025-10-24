import { Router } from "express";
import * as service from './service/book.service.js'

const bookController=Router();

bookController.post('/addOne',service.addOneBookService);
bookController.post('/addMany',service.addManyBook);
bookController.post('/update',service.bookUpdateService);
bookController.get('/byTitle',service.cearchByTitleService);
bookController.post('/byYears',service.SearchByYearsService);
bookController.post('/byGenres',service.searchByGenres);
bookController.get('/sortByYear',service.sortByYearService);
bookController.post('/notInclude',service.notIncludeService);
bookController.delete('/deleteBook',service.deleteOldBooks);
bookController.post('/afterYear',service.afterYear);
bookController.get('/unwindGenres',service.unwindGenres);
bookController.get('/joinBooksLogs',service.joinBooksLogs);

export default bookController


