<script setup>
import testimonials from '~/data/testimonials.json';
const active = ref(0);
const current = computed(() => testimonials[active.value]);
</script>

<template>
    <section id="testimonials" class="testimonials-section section-space page-gutter" aria-labelledby="testimonials-heading">
        <div class="testimonials-top">
            <div class="testimonials-intro"><h2 id="testimonials-heading">Good words.<br />Good people.</h2><p class="eyebrow">04 / From the people I've worked with</p></div>
            <div class="quote-header">
                <span class="quote-mark" aria-hidden="true">“</span>
                <div class="quote-controls"><span class="eyebrow">0{{ active + 1 }} / 0{{ testimonials.length }}</span><div><button class="arrow-button" aria-label="Previous testimonial" @click="active = (active + testimonials.length - 1) % testimonials.length">←</button><button class="arrow-button" aria-label="Next testimonial" @click="active = (active + 1) % testimonials.length">→</button></div></div>
            </div>
        </div>
        <div class="testimony-content">
            <div class="quote-stage" aria-live="polite" aria-atomic="true">
                <a :key="current.image" :href="current.linkedin_link" target="_blank" rel="noopener noreferrer" class="testimonial-portrait" :aria-label="`View ${current.name} on LinkedIn`">
                    <img :src="current.image" :alt="current.name" width="800" height="800" loading="lazy" decoding="async" />
                </a>
                <div :key="current.name" class="quote-copy">
                    <blockquote>{{ current.testimony.replace(/^"|"$/g, '') }}</blockquote>
                    <a :href="current.linkedin_link" target="_blank" rel="noopener noreferrer" class="quote-author">
                        <span class="quote-author-name">
                            <span>{{ current.name }}</span>
                            <svg class="linkedin-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.1 20.45H3.54V9H7.1v11.45Z" /></svg>
                            <svg class="external-link-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        </span>
                        <span class="eyebrow">{{ current.title }}</span>
                    </a>
                </div>
            </div>
        </div>
    </section>
</template>
