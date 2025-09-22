"use strict";
const axios = require("axios");

const apiUrl = `https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/all-vehicles-model/records`;

const getVehicles = async (req, res) => {
  try {
    const queryParams = new URLSearchParams();
        
    queryParams.append('limit', -1); // Set default limit
    queryParams.append('select', 'id,make,model,year');
    
    const response = await axios.get(`${apiUrl}?${queryParams.toString()}`);

    res.send({
      result: 200,
      data: response.data.results
    });
  } catch (err) {
    console.log(err);
    res.send({ result: 500, error: err.message });
  }
};

const getVehicleById = async (req, res) => {
  try {
    const id = req.params.id;
    
    const queryParams = new URLSearchParams();
    queryParams.append('where', `id='${id}'`);
    queryParams.append('select', 'id,make,model,year');
    
    const response = await axios.get(`${apiUrl}?${queryParams.toString()}`);
    
    if (response.data.results.length === 0) {
      return res.send({ result: 404, error: "Vehicle not found" });
    }

    res.send({
      result: 200,
      data: response.data.results[0]
    });
  } catch (err) {
    console.log(err);
    res.send({ result: 500, error: err.message });
  }
};

module.exports = { getVehicles, getVehicleById };