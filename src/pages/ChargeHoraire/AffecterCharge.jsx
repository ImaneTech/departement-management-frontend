import React, { useState } from 'react';

const AffectationModuleForm = () => {
  const [formData, setFormData] = useState({
    professeur: '',
    filiere: '',
    module: '',
    volumeHoraire: '',
    cycle: '',
    semestre: '',
  });

  const professeurs = ['Arioua', 'Bachaoui', 'Barakat', 'Benkabbour'];
  const filieres = ['BCG', 'GAT', 'Master GE'];
  const modules = ['Géologie', 'Hydrologie', 'Cartographie', 'PFE'];
  const cycles = ['Licence', 'Master'];
  const semestres = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Affectation enregistrée:', formData);
    // Envoyer à votre backend ici
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-xl rounded-2xl">
      <h2 className="text-2xl font-bold mb-6 text-center">Affecter un Module à un Professeur</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-semibold">Professeur</label>
          <select name="professeur" value={formData.professeur} onChange={handleChange} required
            className="w-full p-2 border rounded">
            <option value="">-- Choisir un professeur --</option>
            {professeurs.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold">Filière</label>
          <select name="filiere" value={formData.filiere} onChange={handleChange} required
            className="w-full p-2 border rounded">
            <option value="">-- Choisir une filière --</option>
            {filieres.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold">Module</label>
          <select name="module" value={formData.module} onChange={handleChange} required
            className="w-full p-2 border rounded">
            <option value="">-- Choisir un module --</option>
            {modules.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-semibold">Volume Horaire (h)</label>
          <input type="number" name="volumeHoraire" value={formData.volumeHoraire}
            onChange={handleChange} required min="1"
            className="w-full p-2 border rounded" />
        </div>

        <div className="flex gap-4">
          <div className="w-1/2">
            <label className="block font-semibold">Cycle</label>
            <select name="cycle" value={formData.cycle} onChange={handleChange} required
              className="w-full p-2 border rounded">
              <option value="">-- Cycle --</option>
              {cycles.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="w-1/2">
            <label className="block font-semibold">Semestre</label>
            <select name="semestre" value={formData.semestre} onChange={handleChange} required
              className="w-full p-2 border rounded">
              <option value="">-- Semestre --</option>
              {semestres.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Affecter
        </button>
      </form>
    </div>
  );
};

export default AffectationModuleForm;
