import { useState } from "react";
function BookForm(props){
    const [formdata,setFormdata]=useState({
        titre: props.initialValues.titre || "",
        auteur: props.initialValues.auteur || "",
        annee: props.initialValues.annee || "",
        genre: props.initialValues.genre || "Roman"
    });
    const [errors,setErrors]=useState({});
    function handleChange(e){
        //const{name,value}=e.target;
        //setFormdata({...formdata,[name]:value});
        setFormdata({...formdata,[e.target.name]:e.target.value});
    }
    function validate(){
        const newErrors={};
        const anneeEncours=new Date().getFullYear();
        if(formdata.titre.trim().length<2){
            newErrors.titre= "Le titre doit contenir au moins 2 caractères.";
        }
        if(formdata.auteur.trim()===""){
            newErrors.auteur="L’auteur est obligatoire."
        }
        if(formdata.annee==="" || 
            Number(formdata.annee)<1000 || 
            Number(formdata.annee)>anneeEncours){
                newErrors.annee="L’année doit être comprise entre 1000 et l’année en cours"
            }
        setErrors(newErrors);
        return Object.keys(newErrors).length===0;
    }
    function handleSubmit(e){
        e.preventDefault();
        if (validate()){
            props.onSubmit({...formdata,titre: formdata.titre.trim(),
                auteur: formdata.auteur.trim(),
                annee: Number(formdata.annee),
                
            });
        }
    }
    return (
    <div className="form-container">
    <form onSubmit={handleSubmit} className="book-form">
      <div>
        <label>Titre :</label>
        <input type="text" name="titre" value={formdata.titre} onChange={handleChange}
        className={errors.titre ? "error" : ""}
        />
        {errors.titre && <p>{errors.titre}</p>}
      </div>
      <div>
        <label>Auteur :</label>
        <input type="text" name="auteur" value={formdata.auteur} onChange={handleChange}
        className={errors.auteur ? "error" : ""}
        />
        {errors.auteur && <p>{errors.auteur}</p>}
      </div>
      <div>
        <label>Année :</label>
        <input type="number" name="annee" value={formdata.annee} onChange={handleChange}
          className={errors.annee ? "error" : ""}
        />
        {errors.annee && <p>{errors.annee}</p>}
      </div>
      <div>
        <label>Genre :</label>
        <select name="genre" value={formdata.genre} onChange={handleChange}
        >
          <option value="Roman">Roman</option>
          <option value="Conte">Conte</option>
          <option value="Science-fiction">Science-fiction</option>
        </select>
      </div>
      <button type="submit">
        {props.submitLabel}
      </button>
    </form>
    </div>
    );
}
export default BookForm;