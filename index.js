async function getInfo() {
    const data = await fetch(
      "https://api.cars-base.ru/marks?pageSize=5&fields=id%2Cname%2Ccyrillic_name&sort_by=name&token=test"
    )
      .then((response) => response.json())
      .then((commits) => commits);
    console.log(data);
  
    await data.data.forEach((element) => {
      console.log(element.name);
    });
  }
  