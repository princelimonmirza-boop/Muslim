
import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Download, 
  Type, 
  Palette, 
  Save, 
  ChevronLeft,
  Calendar,
  FileText,
  StickyNote
} from 'lucide-react';
import { Note } from '../types';

const NotesApp: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('notes_data');
    return saved ? JSON.parse(saved) : [];
  });
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    localStorage.setItem('notes_data', JSON.stringify(notes));
  }, [notes]);

  const createNote = () => {
    const newNote: Note = {
      id: Date.now().toString(),
      title: '',
      content: '',
      color: 'bg-white',
      fontSize: 16,
      createdAt: Date.now()
    };
    setEditingNote(newNote);
  };

  const saveNote = () => {
    if (!editingNote) return;
    const existing = notes.findIndex(n => n.id === editingNote.id);
    if (existing >= 0) {
      const updated = [...notes];
      updated[existing] = editingNote;
      setNotes(updated);
    } else {
      setNotes([editingNote, ...notes]);
    }
    setEditingNote(null);
  };

  const deleteNote = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('নোটটি মুছে ফেলতে চান?')) {
      setNotes(notes.filter(n => n.id !== id));
    }
  };

  const exportToPDF = () => {
    if (!editingNote) return;
    // Simple way to "export": print dialog
    // A real app would use a library like jspdf.
    // For this context, we simulate by opening a print window with the content
    const printContent = `
      <div style="padding: 40px; font-family: sans-serif;">
        <h1 style="color: #333;">${editingNote.title || 'শিরোনামহীন নোট'}</h1>
        <p style="color: #666; font-size: 12px;">তারিখ: ${new Date(editingNote.createdAt).toLocaleDateString('bn-BD')}</p>
        <hr/>
        <div style="font-size: ${editingNote.fontSize}px; line-height: 1.6; margin-top: 20px;">
          ${editingNote.content.replace(/\n/g, '<br/>')}
        </div>
      </div>
    `;
    const win = window.open('', '_blank');
    if (win) {
      win.document.body.innerHTML = printContent;
      win.print();
    }
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const colors = [
    { name: 'সাদা', class: 'bg-white' },
    { name: 'হলুদ', class: 'bg-amber-50' },
    { name: 'নীল', class: 'bg-blue-50' },
    { name: 'সবুজ', class: 'bg-emerald-50' },
    { name: 'লাল', class: 'bg-rose-50' },
    { name: 'বেগুনী', class: 'bg-purple-50' },
  ];

  if (editingNote) {
    return (
      <div className={`fixed inset-0 z-[70] flex flex-col ${editingNote.color} animate-in fade-in slide-in-from-right duration-300`}>
        <header className="p-4 flex items-center justify-between border-b border-black/5 bg-white/20 backdrop-blur-sm sticky top-0">
          <button onClick={() => setEditingNote(null)} className="p-2 hover:bg-black/5 rounded-full">
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            <button 
              onClick={exportToPDF}
              className="p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
              title="PDF হিসেবে সেভ করুন"
            >
              <Download className="w-5 h-5 text-slate-600" />
            </button>
            <button 
              onClick={saveNote}
              className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full transition-colors"
              title="নোট সেভ করুন"
            >
              <Save className="w-5 h-5" />
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 md:p-12 max-w-4xl mx-auto w-full">
          <input 
            type="text" 
            placeholder="শিরোনাম..."
            className="w-full bg-transparent text-3xl font-bold border-none outline-none mb-6 placeholder:text-black/20"
            value={editingNote.title}
            onChange={(e) => setEditingNote({ ...editingNote, title: e.target.value })}
          />

          <div className="flex flex-wrap items-center gap-4 mb-8 py-3 border-y border-black/5">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-black/40" />
              <div className="flex gap-1">
                {colors.map(c => (
                  <button 
                    key={c.class}
                    onClick={() => setEditingNote({ ...editingNote, color: c.class })}
                    className={`w-6 h-6 rounded-full border border-black/10 ${c.class} ${editingNote.color === c.class ? 'ring-2 ring-emerald-500' : ''}`}
                  />
                ))}
              </div>
            </div>
            <div className="h-4 w-px bg-black/10" />
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4 text-black/40" />
              <input 
                type="range" min="12" max="32" 
                value={editingNote.fontSize}
                onChange={(e) => setEditingNote({ ...editingNote, fontSize: parseInt(e.target.value) })}
                className="w-24 accent-emerald-500"
              />
              <span className="text-xs font-mono text-black/40">{editingNote.fontSize}px</span>
            </div>
          </div>

          <textarea 
            placeholder="আপনার কথাগুলো এখানে লিখুন..."
            className="w-full bg-transparent border-none outline-none resize-none min-h-[60vh] placeholder:text-black/20 leading-relaxed"
            style={{ fontSize: `${editingNote.fontSize}px` }}
            value={editingNote.content}
            onChange={(e) => setEditingNote({ ...editingNote, content: e.target.value })}
          />
        </main>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 pb-24">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 mb-1">নোটবুক</h2>
          <p className="text-slate-500">আপনার প্রয়োজনীয় সব তথ্য এখানে লিখে রাখুন</p>
        </div>
        <button 
          onClick={createNote}
          className="bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-700 shadow-lg shadow-emerald-200 transition-all flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          নতুন নোট
        </button>
      </div>

      <div className="relative mb-8">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input 
          type="text" 
          placeholder="নোট খুঁজুন..."
          className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-emerald-500 outline-none"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNotes.map((note) => (
          <div 
            key={note.id}
            onClick={() => setEditingNote(note)}
            className={`${note.color} p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer relative overflow-hidden h-64 flex flex-col`}
          >
            <div className="flex justify-between items-start mb-4 relative z-10">
              <h3 className="text-xl font-bold text-slate-800 line-clamp-1">
                {note.title || 'শিরোনামহীন'}
              </h3>
              <button 
                onClick={(e) => deleteNote(note.id, e)}
                className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
            <p 
              className="text-slate-600 line-clamp-4 flex-1 relative z-10"
              style={{ fontSize: `${Math.min(note.fontSize, 18)}px` }}
            >
              {note.content || 'কিছু লেখা নেই...'}
            </p>
            <div className="mt-4 flex items-center gap-2 text-slate-400 text-[10px] relative z-10">
              <Calendar className="w-3 h-3" />
              <span>{new Date(note.createdAt).toLocaleDateString('bn-BD')}</span>
              <FileText className="w-3 h-3 ml-2" />
              <span>{note.content.length} বর্ণ</span>
            </div>
            <div className="absolute top-0 right-0 w-16 h-16 bg-black/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
          </div>
        ))}
        {filteredNotes.length === 0 && (
          <div className="col-span-full py-20 text-center flex flex-col items-center opacity-40">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <StickyNote className="w-10 h-10" />
            </div>
            <p className="text-slate-500 font-medium">কোন নোট পাওয়া যায়নি</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotesApp;
