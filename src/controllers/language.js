const {
  createLanguage,
  fetchLanguages,
  fetchLanguageById,
  updateLanguageById,
  deleteLanguageById,
} = require('../services/language'); 
const response = require('../../utils/response'); 

exports.insertLanguage = async(req, res) => { 
  const result = await createLanguage(req.body); 
  return response.created(res, result); 
}; 

exports.retrieveLanguage = async(req, res) => { 
  const result = await fetchLanguages(req.query); 
  return response.ok(res, result); 
}; 

exports.retrieveLanguageById = async(req, res) => { 
  const { id } = req.params; 
  const result = await fetchLanguageById(id); 
  return response.ok(res, result); 
}; 

exports.modifyLanguage = async(req, res) => { 
  const { id } = req.params; 
  const result = await updateLanguageById(id, req.body); 
  return response.ok(res, result); 
}; 

exports.removeLanguage = async(req, res) => { 
  const { id } = req.params; 
  const result = await deleteLanguageById(id); 
  return response.ok(res, result); 
}; 