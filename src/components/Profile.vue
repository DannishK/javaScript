<script setup>

const userDetails = JSON.parse(localStorage.getItem('user'))
</script>


    <template>
        <v-container width="50%" style="background-color: aqua;" class="mt-12">
            <v-row>
                <v-col>
                    <v-card>
                        <v-img src="" class="h-50" cover></v-img>
                        <v-card-title>{{ userDetails.name  }}</v-card-title>
                        <v-card-text>{{ userDetails.email }}</v-card-text>
                        <v-card-text>{{ userDetails.p }}</v-card-text>
                        <v-card-text>{{ userDetails.gymLocation }}</v-card-text>
                        <div v-if="userDetails.subscription">
                        <v-card-text>your current subscription is: {{ userDetails.subscription.name }} at {{ userDetails.subscription.price }}</v-card-text>
                        </div>
                        <div v-else>
                            <v-btn color="primary" variant="outlined" to="/bundles">
                                Select a Bundle
                            </v-btn>
                        </div>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>

    </template>