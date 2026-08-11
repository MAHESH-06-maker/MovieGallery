import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'
import conf from '../conf/conf'

const RTE = ({ name, control, label, defaultValue = "" }) => {
  return (
    <div>
      {label && <label style={{ fontFamily: 'var(--font-main)', fontWeight: 700, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-charcoal)', display: 'inline-block', marginBottom: '0.4rem' }}>{label}</label>}
      <Controller
        name={name || 'content'}
        control={control}
        defaultValue={defaultValue}
        render={({ field: { onChange, value } }) => {
          return (
            <Editor
              apiKey={conf.TinyMceAPIKey}
              value={value || ""}
              onEditorChange={onChange}
              init={{
                height: 500,
                min_height: 300,
                menubar: true,
                plugins: [
                  "image",
                  "advlist",
                  "autolink",
                  "lists",
                  "link",
                  "image",
                  "charmap",
                  "preview",
                  "anchor",
                  "searchreplace",
                  "visualblocks",
                  "code",
                  "fullscreen",
                  "insertdatetime",
                  "media",
                  "table",
                  "code",
                  "help",
                  "wordcount",
                  "anchor",
                ],
                toolbar:
                  "undo redo | blocks | image | bold italic forecolor | alignleft aligncenter bold italic forecolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent |removeformat | help",
                // Modernist Matinee themed content styles
                content_style: `
                @import url('https://fonts.googleapis.com/css2?family=Archivo+Narrow:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,700&display=swap');
                body {
                  font-family: 'Archivo Narrow', Arial, sans-serif;
                  font-size: 15px;
                  color: #2c2a27;
                  background-color: #fcf9f8;
                  padding: 1rem 1.5rem;
                  line-height: 1.7;
                }
                h1, h2, h3, h4 {
                  font-family: 'Archivo Narrow', Arial, sans-serif;
                  font-weight: 800;
                  color: #2c2a27;
                  text-transform: uppercase;
                  letter-spacing: -0.01em;
                }
                a { color: #d95030; text-decoration: none; border-bottom: 1px solid #d95030; }
              `,
                // Skin matches warm palette
                skin: 'oxide',
                content_css: 'default',
              }}
            />
          )
        }}
      />
    </div>
  )
}

export default RTE
