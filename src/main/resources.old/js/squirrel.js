// Squirrel application
// --------------------
//
async function getVersion() {
  document.getElementById("header-version").innerHTML = await fetch('/version').then(response => response.json()).then(response => response.version);
}
getVersion();

function footer() {
  document.getElementById("footer-right").innerHTML = "Page generated at " + new Date().toString();
}

async function projects() {
  document.getElementById("main-panel").innerHTML = "PROJECTS";
//  document.getElementById("projects").innerHTML = await fetch('/projects').then(response => response.json()).then(response => response.version);
}

function settings() {
  document.getElementById("main-panel").innerHTML = "SETTINGS";
}


let showBuildsID;
let builds = "";
let count = 0;

function showBuilds() {
  showBuildsID = setInterval(function () {
    if (count<7) {
        count++;
    builds = builds + "<br>" + count;

    document.getElementById('build').innerHTML = builds;
    footer();
    }
  }, 1000);
}

showBuilds();

/*


// Name and version
const header = new Vue({
  el: '#header-left',
  data: {
    name: 'Squirrel',
    version: ''
  },
  created() {
    console.log("fetch version");
    fetch('/version').then(response => response.json())
                     .then(response => this.version = response.version);
    }
})

import { createApp, ref } from '/js/vue.js';

const app = createApp({
  setup() {
    const count = ref(0);
    return {
      count
    };
  }
});

app.mount('#app');

async function version() {
  const versionPromise = new Promise(
    (res, rej) => {

  });
}

const { createApp, ref } = Vue;

createApp({
    data() {
        return {
            version: '1.2.3'
        };
    },
    methods: {
                getAllPersons(page) {
                    fetch('/api/persons?page=${page - 1}&size=${this.pageSize}')
                        .then(response => response.json())
                        .then(data => {
                            this.persons = data.content;
                            this.totalPages = data.totalPages;
                        })
                        .catch(error => {
                            console.error('Error fetching persons:', error);
                        });
                },
                showPersonModal(person) {
                    this.editMode = !!person;
                    this.modalVisible = true;
                    if (person) {
                        this.editedPersonId = person.id;
                        this.formData = { ...person };
                    } else {
                        this.resetForm();
                    }
                    document.getElementById('person-dialog').showModal();
                },
                closeModal() {
                    this.modalVisible = false;
                    this.editMode = false;
                    this.resetForm();
                    document.getElementById('person-dialog').close();
                },
            },
            mounted() {
                this.getAllPersons(this.currentPage);
            }
    }
}).mount('#app');
*/

