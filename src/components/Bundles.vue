<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router =useRouter();

const showBundleDialog = ref(false);
const isLoggedIn = localStorage.getItem("authToken");
const selectedBundle = ref(null);
const selectedPrice = ref (null);

function showBundle(name, price){
    if(isLoggedIn){
        selectedBundle.value = name
        selectedPrice.value = price
        showBundleDialog.value = true
        
    }else{
        router.push('/login')
    }
    
}
function subscribe(){
         const userDetails= JSON.parse(localStorage.getItem('user'))
         userDetails.subscription={
            name: selectedBundle.value,
            price: selectedPrice.value
         }
        localStorage.setItem('user', JSON.stringify(userDetails))
        showBundleDialog.value = false
    }
</script>


    <template>
        <v-container style="background-color:#5AFF1E;margin-bottom: 10px;" class="mt-12">
            <v-row justify="center">
                <div class="text-display-medium mb-12">Bundles and Pricing</div>
            </v-row>
            <v-row>
                <div class="text-label-medium font-italic">Click on a bundle to subscribe</div>
            </v-row>
            <v-row>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;" @click="showBundle('Daily Pass', 500)">
                        <v-icon color="#FFEE00" icon="mdi-calendar-month" size="large" class="mt-8"></v-icon>
                        <v-card-title color="#FFEE00">Daily Pass</v-card-title>
                        <v-card-text>500 Ksh</v-card-text>
                    </v-card>

                 </v-col>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;" @click="showBundle('Weekly Pass', 2000)">
                        <v-icon color="#FFEE00" icon="mdi-calendar-blank" size="large" class="mt-8"></v-icon>
                        <v-card-title color="#FFEE00">Weekly Pass</v-card-title>
                        <v-card-text>2000 Ksh</v-card-text>
                    </v-card>

                 </v-col>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;" @click="showBundle('Monthly Pass', 6000)">
                        <v-icon color="#FFEE00" icon="mdi-calendar-month-outline" size="large" class="mt-8"></v-icon>
                        <v-card-title color="#FFEE00">Monthly Pass</v-card-title>
                        <v-card-text>6000 Ksh</v-card-text>
                    </v-card>

                 </v-col>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;" @click="showBundle('Yearly Pass', 26000)" >
                        <v-icon color="#FFEE00" icon="mdi-clock-outline" size="large" class="mt-8"></v-icon>
                        <v-card-title color="#FFEE00">Yearly Pass</v-card-title>
                        <v-card-text>26000 Ksh</v-card-text>
                    </v-card>

                 </v-col>
                 
                 
            </v-row>
            <v-row>
                <v-col md="12">              
                    <v-card class="text-center" style="padding: 10px;" @click="showBundle('Lifetime Pass', 306000)">
                        <v-icon color="#FFEE00" icon="mdi-star-four-points-outline" size="large" class="mt-8"></v-icon>
                        <v-card-title color="#FFEE00">Lifetime Pass</v-card-title>
                        <v-card-text>306,000 Ksh</v-card-text>
                    </v-card>

                 </v-col>

            </v-row>

        </v-container>
        <!-- whats included -->
        <v-container style="background-color:#5AFF1E;margin-bottom: 10px;">
            <v-row justify="center">
                <div class="text-display-medium mb-12 ">What’s Included in Your Membership?</div>
              
            </v-row>
            <v-row>
                <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;">
                        <v-icon color="#FFEE00" icon="mdi-weight-lifter" size="large" class="mt-8"></v-icon>
                        <!-- <v-card-title color="#FFEE00">Strength trainig</v-card-title> -->
                        <v-card-text color="#FFEE00" class="text-body-large">Strength trainig</v-card-text>
                        
                    </v-card>

                 </v-col>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;">
                        <v-icon color="#FFEE00" icon="mdi-gymnastics" size="large" class="mt-8"></v-icon>
                        
                        <v-card-text color="#FFEE00" class="text-body-large">Gymnastics</v-card-text>
                        
                    </v-card>

                 </v-col>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;">
                        <v-icon color="#FFEE00" icon="mdi-shower-head" size="large" class="mt-8"></v-icon>
                        
                        <v-card-text color="#FFEE00" class="text-body-large">Available showers</v-card-text>
                    </v-card>

                 </v-col>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;" >
                        <v-icon color="#FFEE00" icon="mdi-weight-lifter" size="large" class="mt-8"></v-icon>
                        <v-card-text color="#FFEE00" class="text-body-large">Assisting trainers</v-card-text>
                    </v-card>

                 </v-col>
                 

            </v-row>
            <v-row>
                <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;">
                        <v-icon color="#FFEE00" icon="mdi-account-group" size="large" class="mt-8"></v-icon>
                        
                        <v-card-text color="#FFEE00" class="text-body-large">group sessions</v-card-text>
                    </v-card>

                 </v-col>
                 <v-col md="3">              
                    <v-card class="text-center" style="padding: 10px;" >
                        <v-icon color="#FFEE00" icon="mdi-hours-24" size="large" class="mt-8"></v-icon>
                       
                        <v-card-text color="#FFEE00" class="text-body-large">24/7 Gym Open</v-card-text>

                    </v-card>

                 </v-col>

            </v-row>
        </v-container>
        <v-container style="background-color:#5AFF1E;;margin-bottom: 10px;">
            <v-row >
                <V-col>
                <div class="text-display-medium mb-12 ">How to Join NextGen Gym</div>
                </V-col>
            </v-row>
            <v-row>
                <v-list>
                    <v-list-item>1.Select prefered bundle</v-list-item>
                    <v-list-item>2.Sign up</v-list-item>
                    <v-list-item>3.Fill in the form</v-list-item>
                    <v-list-item>4.Make payment</v-list-item>
                </v-list>
            </v-row>
        </v-container>
          <v-dialog v-model="showBundleDialog" max-width="600" >

      <v-card prepend-icon="mdi-account" title="Subscribe to Bundle" >
        <v-card-text>
          You are about to subscribe to {{ selectedBundle }} at {{ selectedPrice }}. Click on the button below to complete payment
        </v-card-text>

        <v-divider></v-divider>

        <v-card-actions>
         <v-spacer></v-spacer>
          <v-btn text="Close" variant="plain" @click="showBundleDialog = false" ></v-btn>
          <v-btn color="primary" variant="tonal" @click="subscribe()" >Subscribe</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    </template>