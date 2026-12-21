const works=[
 [5,'IL TOTO','Λευκό σήμα σε μαύρο ύφασμα και στα δύο μανίκια.'],
 [9,'Athens','Το μάτι σε φούξια μπλούζα με χρυσό μαίανδρο.'],
 [8,'Greek Alphabet','Το ελληνικό αλφάβητο με μοτίβα από την αρχαία Ελλάδα.'],
 [7,'Road Trip','Ταξιδιωτική εικονογράφηση σε γαλάζιο φόντο.'],
 [1,'PP','Χρυσό μονόγραμμα σε μαύρο T-shirt.'],
 [6,'Monochrome','Ασπρόμαυρη εικονογράφηση με λεπτές γραμμές.']
]
const captions=['White emblem on black cotton and both sleeves.','A colourful eye with a gold Greek key on pink.','The Greek alphabet with motifs from ancient Greece.','A road trip illustration on blue.','A gold monogram on black.','Fine lines in black and white.']
let cursor=0
function showPhoto(step){
 cursor=(cursor+step+works.length)%works.length
 const [id,title,caption]=works[cursor]
 $('dialog img').src='studio/'+id+'.webp'
 $('dialog img').alt=title
 $('dialog p').textContent=title+' · '+(document.documentElement.lang==='en'?captions[cursor]:caption)
 $('#counter').textContent=(cursor+1)+' / '+works.length
}
works.forEach(([id,title,caption],i)=>{
 const b=document.createElement('button')
 b.innerHTML='<img loading="lazy" width="800" height="1000" src="studio/'+id+'.webp" alt="'+caption+'"><strong>'+title+'</strong>'
 b.onclick=()=>{cursor=i;showPhoto(0);modal.showModal()}
 $('.grid').append(b)
})
$('#prev').onclick=()=>showPhoto(-1);$('#next').onclick=()=>showPhoto(1)
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onkeydown=e=>{if(e.key==='ArrowRight')showPhoto(1);if(e.key==='ArrowLeft')showPhoto(-1)}
let startTouch
modal.ontouchstart=e=>startTouch=e.touches[0].clientX
modal.ontouchend=e=>{let dx=e.changedTouches[0].clientX-startTouch;if(Math.abs(dx)>50)showPhoto(dx<0?1:-1)}
