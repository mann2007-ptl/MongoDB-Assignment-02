const express = require("express");
const router = express.Router();
const {
    createNote,
    bulkCreateNotes,
    getAllNotes,
    getNoteById,
    updateNote,
    patchNote,
    deleteNote,
    bulkDeleteNotes,
    getNotesByCategory,
    getNotesByPinnedStatus,
    getNoteSummary,
    filterNotes,
    filterPinnedNotes,
    filterByCategory,
    filterByDateRange,
    paginateNotes,
    paginateNotesByCategory,
    sortNotes,
    sortPinnedNotes,
} = require("../controllers/note.controller");

router.post("/", createNote);
router.post("/bulk", bulkCreateNotes);

router.get("/filter", filterNotes);
router.get("/filter/pinned", filterPinnedNotes);
router.get("/filter/category", filterByCategory);
router.get("/filter/date-range", filterByDateRange);

router.get("/paginate", paginateNotes);
router.get("/paginate/category/:category", paginateNotesByCategory);

router.get("/sort", sortNotes);
router.get("/sort/pinned", sortPinnedNotes);

router.get("/category/:category", getNotesByCategory);
router.get("/status/:isPinned", getNotesByPinnedStatus);

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.get("/:id/summary", getNoteSummary);

router.put("/:id", updateNote);
router.patch("/:id", patchNote);
router.delete("/bulk", bulkDeleteNotes);
router.delete("/:id", deleteNote);

module.exports = router;
