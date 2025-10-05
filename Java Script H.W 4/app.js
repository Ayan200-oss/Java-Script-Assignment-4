// ************Chapter 21-25************

// **Question#1**

// i
// var mainContent = document.getElementById("main-content");
//     console.log(mainContent);

// ii

    // console.log(mainContent.children);


// iii

    //   var renderElements = document.getElementsByClassName("render");
    // for (var i = 0; i < renderElements.length; i++) {
    //   document.write(renderElements[i].innerHTML + "<br>");
    // }

// iv


        // document.getElementById("first-name").value = "Alex";



// v

    //       document.getElementById("last-name").value = "Bank";
    // document.getElementById("email").value = "alexbank@example.com";


// **Question#2**
    
// Helper function to show node type name
// function getNodeTypeName(node) {
//   switch (node.nodeType) {
//     case 1: return "ELEMENT_NODE";
//     case 2: return "ATTRIBUTE_NODE";
//     case 3: return "TEXT_NODE";
//     case 8: return "COMMENT_NODE";
//     case 9: return "DOCUMENT_NODE";
//     case 10: return "DOCUMENT_TYPE_NODE";
//     default: return "UNKNOWN_NODE";
//   }
// }

// // i
// var formContent = document.getElementById("form-content");
// document.write("<b>1. Node type of form-content:</b> " + 
//   formContent.nodeType + " (" + getNodeTypeName(formContent) + ")<br><br>");

// // ii
// var lastName = document.getElementById("lastName");
// document.write("<b>2. Node type of lastName:</b> " + 
//   lastName.nodeType + " (" + getNodeTypeName(lastName) + ")<br>");
// document.write("<b>   Child node type of lastName:</b> " + 
//   lastName.firstChild.nodeType + " (" + getNodeTypeName(lastName.firstChild) + ")<br><br>");

// // iii
// lastName.firstChild.nodeValue = "Last Name: Updated to Ayan";
// document.write("<b>3. Updated lastName content:</b> " + lastName.innerHTML + "<br><br>");

// // iv
// var mainContent = document.getElementById("main-content");
// document.write("<b>4. First child of main-content:</b> " + 
//   mainContent.firstElementChild.innerHTML + "<br>");
// document.write("<b>   Last child of main-content:</b> " + 
//   mainContent.lastElementChild.innerHTML + "<br><br>");

// // v
// var nextSibling = lastName.nextElementSibling;
// var prevSibling = lastName.previousElementSibling;
// document.write("<b>5. Next sibling of lastName:</b> " + nextSibling.innerHTML + "<br>");
// document.write("<b>   Previous sibling of lastName:</b> " + prevSibling.innerHTML + "<br><br>");

// // vi
// var emailElement = document.getElementById("email");
// document.write("<b>6. Parent node of email:</b> " + emailElement.parentNode.nodeName + "<br>");
// document.write("<b>   Node type of email element:</b> " + 
//   emailElement.nodeType + " (" + getNodeTypeName(emailElement) + ")<br><br>");





    