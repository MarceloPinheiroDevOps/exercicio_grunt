
// 1) Criar um arquivo Gruntfile;

const { options, task, file } = require('grunt');

module.exports = function(grunt) {
    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),
        // 2) Executar a compilação do LESS;
        less: {
            development: {
                files: {
                    './dev/styles/main.css': 'src/styles/main.less'
                }
            }
        },
        //definindo o watch
        watch: {
            less: {
                files: ['./src/styles/*.less'], // Arquivos a serem observados
                tasks: ['less:development'], // Tarefa a ser executada quando os arquivos forem alterados
            },
            html: {
                files: ['./src/index.html'], // Arquivos HTML a serem observados
                tasks: ['replace:dev'], // Tarefa a ser executada quando os arquivos HTML forem alterados
            },
            js: {
                files: ['./src/scripts/*.js'], // Arquivos JS a serem observados
                tasks: ['uglify'], // Tarefa a ser executada quando os arquivos JS forem alterados
            }
        },
        replace: {
            dev: {
                options: {
                    patterns: [
                        // Substituição CSS
                        {
                            match: 'address_css',
                            replacement: './styles/main.css'
                        },
                        //Substituição JS
                        {
                            match: 'address_js',
                            replacement: './scripts/main.min.js'
                        },
                        // Substituição da imagem
                        {
                            match: 'address_img',
                            replacement: '../src/imagens/agenda-Photoroom.png'
                        }
                    ]
                },
                files: [
                    {
                        expand: true,
                        flatten: true,
                        src: ['./src/index.html'], // Arquivo HTML a ser modificado
                        dest: './dev/' // Destino do arquivo modificado
                    }
                ]
            }
        },
        // 3) Executar a minificação do JS;
        uglify: {
            target: {
                files: {
                    './dev/scripts/main.min.js': 'src/scripts/main.js'
                }
            }
        }
    })

    // Importação modulo Grunt Less
    grunt.loadNpmTasks('grunt-contrib-less');
    // Importação modulo Grunt Uglify
    grunt.loadNpmTasks('grunt-contrib-uglify');
    // Imporatação módulo Grunt Watch
    grunt.loadNpmTasks('grunt-contrib-watch');
    //Importação modulo Grunt Replace
    grunt.loadNpmTasks('grunt-replace');

    // 4) Definir a tarefa padrão do Grunt
    grunt.registerTask('default', ['less','uglify', 'watch']);
}