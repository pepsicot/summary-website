loadCatalog().then(()=>show(db.last)).catch(error=>{
  console.error(error)
  $('article').textContent='Не удалось загрузить учебник. Обнови страницу.'
})
setupMarker()
