<script setup>
import { ref } from 'vue'
import HomePage from './HomePage.vue'
//import router from '@/router'
import { useRouter } from 'vue-router'

const router = useRouter();

  const rules = {
    required: value => !!value || 'Required.',
    min: v => v.length >= 8 || 'Min 8 characters',
    emailMatch: () => (`The email and password you entered don't match`),
  }

  const show1 = ref(false)
  const show2 = ref(true)
  const password = ref(null)
  const username = ref(null)

  function login (){
    const userDetails= JSON.parse(localStorage.getItem('userDetails'))
    if (username.value == userDetails.email && password.value ==userDetails.password){
        // proceed to HomePage
        router.push('/hompage')
        localStorage.setItem("isLoggedIn", true);
        router

    }else{
        console.log('invalid credentials. Try again')
    }
  }
</script>


    <template>
        <v-container width="50%" class="text-center mt-12">
            <v-row>
                <v-col md="12">
                    <v-form>
                        <v-col md="12">
                            <!-- <v-icon color="#FFEE00" icon="mdi-dumbbell" size="x-large" class="mt-8 mb-5"></v-icon> -->
                             <v-img src=""></v-img>
                        </v-col>
                        <v-row>
                            <v-col>
                                <div class="text- display-small font-weight-medium">Welcome to Macfit gym</div>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Username</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field variant="outlined" v-model="username"></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="6">
                                <div class="text-title-large font-weight-medium text-right">Password</div>
                            </v-col>
                            <v-col md="6">
                                <v-text-field
                                    v-model="password"
                                    :append-icon="show1 ? 'mdi-eye' : 'mdi-eye-off'"
                                    :rules="[rules.required, rules.min]"
                                    :type="show1 ? 'text' : 'password'"
                                    hint="At least 8 characters"
                                    variant="outlined"
                                    name="input-10-1"
                                    @click:append="show1 = !show1"
                                ></v-text-field>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col md="12">
                                <v-btn style="background-color:#5AFF1E" variant="elevated" width="200px" @click="login">Login</v-btn>
                            </v-col>
                        </v-row>
                        <v-row>
                            <v-col mb="12">
                                <div>New to MacFit gym? 
                                    <router-link to="/signup"> Create a new Account</router-link></div>
                            </v-col>
                        </v-row>

                    </v-form>
                </v-col>
            </v-row>
        </v-container>

    </template>