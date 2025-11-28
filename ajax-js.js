// globle variable Xmlhtpp

var xmlHttp = crateXmlHttpRequest();

function crateXmlHttpRequest() {
  //local varable
  var xmlHttp;
  //IE5 or IE6
  if (window.ActiveXObject) {
    try {
      xmlHttp = new ActiveXObject("Microsoft.XMLHTTP");
    } catch (error) {
      xmlHttp = false;
    }
  } else {
    try {
      xmlHttp = new XMLHttpRequest();
    } catch (error) {
      xmlHttp = false;
    }
  }
  if (!xmlHttp) {
    alert("error creating XMLHttpRequast");
  } else {
    return xmlHttp;
  }
}

function process() {}

function handleSever() {}
