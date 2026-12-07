const BaseURL='https://api.dictionaryapi.dev/api/v2/entries/en/'
let audioURL='';
const input=document.querySelector('input');
const button=document.querySelector('button')
const notfvrt=document.querySelector('.notfvrt')
const fvrt=document.querySelector('.fvrt ')
const word=document.querySelector('.word h2')
const speaker=document.querySelector('.word i')
const phonetic=document.querySelector('.phonetic')
const partOfSpeech=document.querySelector('.part-of-speech')
const meaning=document.querySelector('.meaning p')
const exp=document.querySelector('.exp i')

async function getMeaning() {
     const searchWord=input.value.trim();
     if(!searchWord){
      alert('Please enter a word!');
      return;
     }
     try{ button.disabled=true;
    const response=await fetch(`${BaseURL}${encodeURIComponent(input.value.trim())}`);
    if(!response.ok){
      throw new Error('Word not found!')
    }
    const data=await response.json();
    const entry=data[0];

     word.innerText=searchWord.charAt(0).toUpperCase()+searchWord.slice(1);
     phonetic.innerText=entry.phonetics.find(p=>p.text)?.text || entry.phonetic || "Pronunciation not available";
     partOfSpeech.innerText = entry.meanings
    .map(item => item.partOfSpeech)
    .join(' / ');
    meaning.innerText=entry.meanings[0].definitions[0].definition || "Meaning not available";
    exp.innerText=`"${entry.meanings[0].definitions[0].example    || "Example not available"}"`
  updateHeart();
   input.value=''
 }
 catch(error){
    alert(error.message ==='word not found.'
      ? "Word not found. Try another word."
            : "Something went wrong. Please try again."
    );
 }
 finally{
  button.disabled=false;
 }
  }
  input.addEventListener('keydown',(event)=>{
  if(event.key=='Enter'){
    getMeaning()
  }
  
  });
button.addEventListener('click',()=>{
  getMeaning()
 
})

 speaker.addEventListener('click', () => {
    const text = document.querySelector('.word h2').innerText;

    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'en-US';

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
});

let favorites=JSON.parse(localStorage.getItem('favorites'))||[];

function updateHeart(){
  const currWord=word.innerText.trim().toLowerCase();
  if(favorites.includes(currWord)){
    notfvrt.style.display='none';
    fvrt.style.display='block'
  }
  else{
    notfvrt.style.display='block';
    fvrt.style.display='none'
  }
}
notfvrt.addEventListener('click',()=>{
    const currWord=word.innerText.trim().toLowerCase();
    if(!favorites.includes(currWord)){
      favorites.push(currWord)
    }
    localStorage.setItem('favorites',JSON.stringify(favorites))
    updateHeart();
})
fvrt.addEventListener('click',()=>{
  const currWord=word.innerText.trim().toLowerCase();
    favorites=favorites.filter(item=>item!==currWord);
    localStorage.setItem('favorites', JSON.stringify(favorites));
   updateHeart()
})

updateHeart();