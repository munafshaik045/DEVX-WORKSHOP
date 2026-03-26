const {
    createNoteService,
    getUserNotesService,
    updateNoteService,
    deleteNoteService,
  } = require("../services/noteService");
  
  const createNote = async (req, res) => {
    try {
      const { title, description } = req.body;
  
      const note = await createNoteService(title, description, req.user._id);
  
      res.status(201).json({
        success: true,
        message: "Note created successfully",
        data: note,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };
  
  const getNotes = async (req, res) => {
    try {
      const notes = await getUserNotesService(req.user._id);
  
      res.status(200).json({
        success: true,
        message: "Notes fetched successfully",
        data: notes,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
  
  const updateNote = async (req, res) => {
    try {
      const { title, description } = req.body;
  
      const updatedNote = await updateNoteService(
        req.params.id,
        title,
        description,
        req.user._id
      );
  
      res.status(200).json({
        success: true,
        message: "Note updated successfully",
        data: updatedNote,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };
  
  const deleteNote = async (req, res) => {
    try {
      const result = await deleteNoteService(req.params.id, req.user._id);
  
      res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };
  
  module.exports = {
    createNote,
    getNotes,
    updateNote,
    deleteNote,
  };