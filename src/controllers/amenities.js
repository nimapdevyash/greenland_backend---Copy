const {
  addAmmenities,
  remvoeAmmenityById,
  fetchAmenityByName,
  fetchAmenityById,
  listAmmenities,
  updateAmenityById,
} = require("../services/amenities"); 
const response = require('../../utils/response'); 

exports.addAmmenities = async(req, res) => { 
  const result = await addAmmenities(req.body); 
  return response.created(res, result); 
}; 

exports.listAmmenities = async(req, res) => { 
  const result = await listAmmenities(req.query); 
  return response.ok(res, result); 
}; 

exports.fetchAmenityById = async(req, res) => { 
  const result = await fetchAmenityById(req.params); 
  return response.ok(res, result); 
}; 

exports.fetchAmenityByName = async(req, res) => { 
  const result = await fetchAmenityByName(req.params); 
  return response.ok(res, result); 
}; 

exports.updateAmenityById = async(req, res) => {
  let { id } = req.params;
  const result = await updateAmenityById(id, req.body);
  return response.ok(res, result);
}; 

exports.remvoeAmmenityById = async(req, res) => { 
  const result = await remvoeAmmenityById(req.params); 
  return response.ok(res, result); 
}; 