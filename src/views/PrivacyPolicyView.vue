<template>
  <div class="page privacy-policy container mx-auto p-4">
    <h1 class="text-3xl font-bold mb-6 text-center">Privacy Policy for Brighton Language Academy</h1>
    <p class="text-sm text-gray-600 mb-8 text-center">Effective Date: December 2, 2025</p>

    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">1. Introduction</h2>
      <p class="text-gray-700 leading-relaxed">
        Brighton Language Academy ("we," "our," or "us") operates this Facebook Application (the "App"). This Privacy Policy explains how we collect, use, and protect your information when you use our App or interact with our Facebook Page.
      </p>
    </section>

    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">2. Data We Collect</h2>
      <p class="text-gray-700 leading-relaxed mb-2">
        We may collect the following information when you use our App or Messenger service:
      </p>
      <ul class="list-disc list-inside ml-4 text-gray-700 leading-relaxed">
        <li><strong>Public Profile Information:</strong> Name, profile picture, and language settings (provided by Facebook).</li>
        <li><strong>Contact Information:</strong> Email address or phone number (only if you voluntarily provide it).</li>
        <li><strong>Messages:</strong> Content of messages you send to our Page for support or inquiries.</li>
      </ul>
    </section>

    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">3. How We Use Your Data</h2>
      <p class="text-gray-700 leading-relaxed mb-2">
        We use your data solely for the following purposes:
      </p>
      <ul class="list-disc list-inside ml-4 text-gray-700 leading-relaxed">
        <li>To provide customer support and answer inquiries about our language courses.</li>
        <li>To send you course details or registration information upon your request.</li>
        <li>To improve the functionality of our automated messaging services.</li>
      </ul>
    </section>

    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">4. Data Sharing</h2>
      <p class="text-gray-700 leading-relaxed mb-2">
        We do not sell your personal data. We may share data with:
      </p>
      <ul class="list-disc list-inside ml-4 text-gray-700 leading-relaxed">
        <li><strong>Service Providers:</strong> Third-party tools (such as n8n) used strictly to automate our responses and manage course registrations.</li>
        <li><strong>Legal Compliance:</strong> If required by law or to protect our rights.</li>
      </ul>
    </section>

    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">5. Data Retention and Deletion</h2>
      <p class="text-gray-700 leading-relaxed mb-2">
        We retain your messages only as long as necessary to provide customer service.
      </p>
      <p class="text-gray-700 leading-relaxed">
        <strong>Request Deletion:</strong> You may request the deletion of your data at any time by messaging us with the word "DELETE" or emailing us at <a href="mailto:admin@brightonedu.com" class="text-blue-600 underline underline-offset-2">admin@brightonedu.com</a>. We will remove your information from our records within 30 days.
      </p>
    </section>

    <section class="mb-8">
      <h2 class="text-2xl font-semibold mb-4">6. Contact Us</h2>
      <p class="text-gray-700 leading-relaxed mb-2">
        If you have questions about this policy, please contact us:
      </p>
      <address class="not-italic text-gray-700 leading-relaxed">
        <strong>Brighton Language Academy</strong><br>
        Email: <a href="mailto:admin@brightonedu.com" class="text-blue-600 underline underline-offset-2">admin@brightonedu.com</a><br>
        Address: 56/3 Pratoochai rd. T. Wiang A.MuangPhayao Phayao Province 56000
      </address>
    </section>
  </div>
</template>

<script>
import { useHead } from '@vueuse/head'

export default {
  name: 'PrivacyPolicyView',
  setup() {
    useHead({
      title: 'Privacy Policy - Brighton Language Academy',
      meta: [
        {
          name: 'description',
          content: 'Privacy Policy for Brighton Language Academy, Phayao, Thailand'
        }
      ]
    })
  }
}
</script>

<style scoped>
/* Add any specific styles for this component here if needed */
/* For example, if you want to override global Tailwind styles or add custom ones */
</style>
