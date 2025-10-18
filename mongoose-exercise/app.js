require('dotenv').config();
const mongoose = require('mongoose');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
});

// Define Person Schema
const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    favoriteFoods: [String]
});

// Create Person Model
const Person = mongoose.model('Person', personSchema);

/**
 * Create and Save a Record of a Model
 */
const createAndSavePerson = (done) => {
    const person = new Person({
        name: "John Doe",
        age: 25,
        favoriteFoods: ["pizza", "pasta"]
    });
    
    person.save(function(err, data) {
        if (err) return console.error(err);
        done(null, data);
    });
};

/**
 * Create Many Records with model.create()
 */
const createManyPeople = (arrayOfPeople, done) => {
    Person.create(arrayOfPeople, function(err, people) {
        if (err) return console.error(err);
        done(null, people);
    });
};

/**
 * Use model.find() to Search Your Database
 */
const findPeopleByName = (personName, done) => {
    Person.find({ name: personName }, function(err, people) {
        if (err) return console.error(err);
        done(null, people);
    });
};

/**
 * Use model.findOne() to Return a Single Matching Document
 */
const findOneByFood = (food, done) => {
    Person.findOne({ favoriteFoods: food }, function(err, person) {
        if (err) return console.error(err);
        done(null, person);
    });
};

/**
 * Use model.findById() to Search Your Database By _id
 */
const findPersonById = (personId, done) => {
    Person.findById(personId, function(err, person) {
        if (err) return console.error(err);
        done(null, person);
    });
};

/**
 * Perform Classic Updates by Running Find, Edit, then Save
 */
const findEditThenSave = (personId, done) => {
    Person.findById(personId, (err, person) => {
        if (err) return console.error(err);
        
        // Add hamburger to favoriteFoods
        person.favoriteFoods.push("hamburger");
        
        // If favoriteFoods is Mixed type, mark it as modified
        // person.markModified('favoriteFoods');
        
        person.save((err, updatedPerson) => {
            if (err) return console.error(err);
            done(null, updatedPerson);
        });
    });
};

/**
 * Perform New Updates on a Document Using model.findOneAndUpdate()
 */
const findAndUpdate = (personName, done) => {
    Person.findOneAndUpdate(
        { name: personName },
        { age: 20 },
        { new: true },
        (err, updatedPerson) => {
            if (err) return console.error(err);
            done(null, updatedPerson);
        }
    );
};

/**
 * Delete One Document Using model.findByIdAndRemove
 */
const removeById = (personId, done) => {
    Person.findByIdAndRemove(personId, (err, removedPerson) => {
        if (err) return console.error(err);
        done(null, removedPerson);
    });
};

/**
 * Delete Many Documents with model.remove()
 */
const removeManyPeople = (done) => {
    Person.remove({ name: "Mary" }, (err, result) => {
        if (err) return console.error(err);
        done(null, result);
    });
};

/**
 * Chain Search Query Helpers to Narrow Search Results
 */
const queryChain = (done) => {
    Person.find({ favoriteFoods: "burritos" })
        .sort({ name: 1 })
        .limit(2)
        .select('-age')
        .exec((err, data) => {
            if (err) return console.error(err);
            done(null, data);
        });
};

// Export functions for testing
module.exports = {
    createAndSavePerson,
    createManyPeople,
    findPeopleByName,
    findOneByFood,
    findPersonById,
    findEditThenSave,
    findAndUpdate,
    removeById,
    removeManyPeople,
    queryChain
};