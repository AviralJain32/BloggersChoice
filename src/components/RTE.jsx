import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'
import conf from '../conf/conf'

const RTE = ({ name, control, label, defaultValue = "", error, required = false }) => {
  return (
    <div className='w-full'>
      {label && (
        <label className='block text-sm font-medium text-secondary-700 mb-2'>
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <Controller
        name={name || "content"}
        control={control}
        render={({ field: { onChange, value } }) => (
          <div className={`border rounded-lg ${error ? 'border-red-500' : 'border-secondary-300'}`}>
            <Editor
              apiKey={conf.appwriteAPIID}
              initialValue={defaultValue}
              value={value}
              init={{
                height: 400,
                menubar: false,
                plugins: [
                  "advlist", "autolink", "lists", "link", "image", "charmap", "preview",
                  "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
                  "insertdatetime", "media", "table", "code", "help", "wordcount"
                ],
                toolbar: [
                  "undo redo | formatselect | bold italic backcolor | alignleft aligncenter alignright alignjustify",
                  "bullist numlist outdent indent | removeformat | help | image | link"
                ],
                content_style: `
                  body { 
                    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
                    font-size: 16px; 
                    line-height: 1.6; 
                    color: #374151;
                    padding: 1rem;
                  }
                  h1, h2, h3, h4, h5, h6 { 
                    font-family: 'Merriweather', serif; 
                    font-weight: 700; 
                    margin-top: 1.5rem; 
                    margin-bottom: 1rem; 
                  }
                  h1 { font-size: 2rem; }
                  h2 { font-size: 1.75rem; }
                  h3 { font-size: 1.5rem; }
                  p { margin-bottom: 1rem; }
                  ul, ol { margin-bottom: 1rem; padding-left: 2rem; }
                  blockquote { 
                    border-left: 4px solid #3B82F6; 
                    padding-left: 1rem; 
                    margin: 1rem 0; 
                    font-style: italic; 
                    color: #6B7280;
                  }
                  img { max-width: 100%; height: auto; border-radius: 0.5rem; }
                  a { color: #3B82F6; text-decoration: underline; }
                  a:hover { color: #1D4ED8; }
                `,
                branding: false,
                elementpath: false,
                statusbar: false,
                resize: false,
                paste_data_images: true,
                images_upload_handler: function (blobInfo, success, failure) {
                  // Handle image upload here if needed
                  success('data:' + blobInfo.blob().type + ';base64,' + blobInfo.base64());
                }
              }}
              onEditorChange={onChange}
            />
          </div>
        )}
      />
      
      {error && (
        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default RTE