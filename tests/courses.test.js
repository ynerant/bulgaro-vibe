import test from 'node:test'
import assert from 'node:assert/strict'
import { courses, getCourseById, getCourseForExercise } from '../src/data/courses.js'
import { lessons } from '../src/data/lessons.js'

test('course catalog contains structured sections and examples', () => {
  assert.equal(courses.length, 8)
  assert.equal(getCourseById('unknown'), null)
  assert.ok(courses.reduce((total, course) => total + course.sections.length, 0) >= 48)
  assert.ok(courses.reduce((total, course) => total + course.sections.reduce((sum, section) => sum + section.examples.length, 0), 0) >= 120)

  for (const course of courses) {
    assert.ok(course.id && course.title && course.description, course.id)
    assert.ok(course.sections.length >= 6, course.id)
    assert.ok(course.keyPoints.length >= 3, course.id)
    assert.ok(course.relatedLessons.length >= 2, course.id)

    for (const section of course.sections) {
      assert.ok(section.title, course.id)
      assert.ok(section.paragraphs.length >= 2, `${course.id}: ${section.title}`)
      assert.ok(section.examples.length >= 2, `${course.id}: ${section.title}`)
      for (const example of section.examples) {
        assert.ok(example.bulgarian && example.french, `${course.id}: incomplete example`)
      }
    }
  }
})

test('every exercise links to a course and related lessons exist', () => {
  const lessonIds = new Set(lessons.map(lesson => lesson.id))

  for (const course of courses) {
    for (const lessonId of course.relatedLessons) {
      assert.ok(lessonIds.has(lessonId), `${course.id}: unknown lesson ${lessonId}`)
    }
  }

  for (const lesson of lessons) {
    for (const exercise of lesson.exercises) {
      const course = getCourseForExercise(lesson.id, exercise)
      assert.ok(course, `${lesson.id}: missing course for ${exercise.type}`)
      assert.ok(courses.includes(course), `${lesson.id}: unknown course`)
    }
  }

  assert.equal(getCourseForExercise('alphabet', { type: 'listen' }).id, 'alphabet')
  assert.equal(getCourseForExercise('verbs', { type: 'order' }).id, 'sentence-structure')
})
